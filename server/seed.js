/**
 * seed.js - writes the admin account (and optionally sample content) into
 * MongoDB.
 *
 *   npm run seed:admin   create or reset ONLY the admin account
 *   npm run seed         admin account + replace projects, qualifications and
 *                        contacts with the sample content in seed-data.js
 *
 * Assignment 3 asks for the admin credentials to be hardcoded in the database:
 * this is where that happens. The credentials come from ADMIN_NAME,
 * ADMIN_EMAIL and ADMIN_PASSWORD in .env (see config.js). Running it again
 * resets the admin's password and role, so a forgotten password is one command
 * away from fixed. Users who sign up through the site are never touched.
 */
import mongoose from 'mongoose'
import config from './config/config.js'
import Contact from './models/contact.model.js'
import Project from './models/project.model.js'
import Qualification from './models/qualification.model.js'
import User from './models/user.model.js'
import { projects, qualifications, contacts } from './seed-data.js'

const adminOnly = process.argv.includes('--admin-only')

const upsertAdmin = async () => {
  const { name, email, password } = config.admin
  let admin = await User.findOne({ email })
  const isNew = !admin
  if (isNew) admin = new User({ name, email })
  admin.name = name
  admin.password = password // virtual setter: re-hashes with a fresh salt
  admin.role = 'admin'
  admin.updated = Date.now()
  await admin.save()
  console.log(`${isNew ? 'Created' : 'Reset'} admin account ${email} (role: admin)`)
}

const seedContent = async () => {
  await Promise.all([
    Contact.deleteMany({}),
    Project.deleteMany({}),
    Qualification.deleteMany({}),
  ])
  // The site lists newest first, so insert one at a time in reverse: the first
  // item in seed-data.js ends up newest and is shown at the top.
  const insertInDisplayOrder = async (Model, docs) => {
    for (const doc of [...docs].reverse()) await Model.create(doc)
  }
  await insertInDisplayOrder(Contact, contacts)
  await insertInDisplayOrder(Project, projects)
  await insertInDisplayOrder(Qualification, qualifications)
  console.log(
    `Seeded: ${contacts.length} contact(s), ${projects.length} project(s), ${qualifications.length} qualification(s)`
  )
}

const run = async () => {
  await mongoose.connect(config.mongoUri)
  console.log(`Connected to ${mongoose.connection.name}`)
  await upsertAdmin()
  if (!adminOnly) await seedContent()
  await mongoose.disconnect()
}

run().catch((err) => {
  console.error(err.message)
  process.exit(1)
})
