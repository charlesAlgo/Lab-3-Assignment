/**
 * project.routes.js - REST endpoints for /api/projects.
 *
 *   GET    /api/projects        list all
 *   POST   /api/projects        create
 *   DELETE /api/projects        delete all
 *   GET    /api/projects/:projectId   read one
 *   PUT    /api/projects/:projectId   update one
 *   DELETE /api/projects/:projectId   delete one
 *
 * Reads are public: visitors and signed-in users may view. Every write needs a
 * valid JWT AND the admin role (Assignment 3: users read, the admin manages).
 */
import express from 'express'
import projectCtrl from '../controllers/project.controller.js'
import authCtrl from '../controllers/auth.controller.js'

const router = express.Router()

router
  .route('/api/projects')
  .get(projectCtrl.list)
  .post(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.create)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.removeAll)

router
  .route('/api/projects/:projectId')
  .get(projectCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.remove)

// Whenever :projectId appears in a path, load that document first.
router.param('projectId', projectCtrl.byId)

export default router
