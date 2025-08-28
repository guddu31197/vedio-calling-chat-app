import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
const router = express.Router();

import {
  acceptFriendRequest,
  getMyFriendRequests,
  getMyFriends,
  getOutgoingFriendReqs,
  getRecommendedUsers,
  sendFriendRequest,
} from "../controllers/user.controller.js";

// apply auth middleware to all routes
router.use(protectRoute);

// recommended users
router.get("/", getRecommendedUsers);

// my friends
router.get("/friends", getMyFriends);

// friend requests
router.post("/friend-requests/:id", sendFriendRequest);
router.put("/friend-requests/:id/accept", acceptFriendRequest);

router.get("/friend-requests", getMyFriendRequests);
router.get("/outgoing-friend-requests", getOutgoingFriendReqs);

export default router;
