/**
 * qualification.routes.js - REST endpoints for /api/qualifications.
 *
 *   GET    /api/qualifications        list all
 *   POST   /api/qualifications        create
 *   DELETE /api/qualifications        delete all
 *   GET    /api/qualifications/:qualificationId   read one
 *   PUT    /api/qualifications/:qualificationId   update one
 *   DELETE /api/qualifications/:qualificationId   delete one
 *
 * Reads are public: visitors and signed-in users may view. Every write needs a
 * valid JWT AND the admin role (Assignment 3: users read, the admin manages).
 */
import express from 'express'
import qualificationCtrl from '../controllers/qualification.controller.js'
import authCtrl from '../controllers/auth.controller.js'

const router = express.Router()

router
  .route('/api/qualifications')
  .get(qualificationCtrl.list)
  .post(authCtrl.requireSignin, authCtrl.isAdmin, qualificationCtrl.create)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, qualificationCtrl.removeAll)

router
  .route('/api/qualifications/:qualificationId')
  .get(qualificationCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, qualificationCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, qualificationCtrl.remove)

// Whenever :qualificationId appears in a path, load that document first.
router.param('qualificationId', qualificationCtrl.byId)

export default router
