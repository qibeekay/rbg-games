import type { StoryNode, StoryNodeId } from "../types";

export const ENDERS_STORY_DATA: Record<StoryNodeId, StoryNode> = {
  start: {
    id: "start",
    text: "INITIALIZING BATTLE SCHOOL TRAINING SIMULATION v4.2...\n\n> USER AUTHENTICATED: CADET\n> SCENARIO: TACTICAL COMMAND\n\nYou stand on the command deck. The enemy fleet is approaching from Sector 7. Your platoon is awaiting orders. The gravity is low, and the air smells of recycled oxygen and ozone.",
    choices: [
      {
        id: "1",
        text: "Deploy drone swarm to intercept.",
        nextNodeId: "drones",
      },
      {
        id: "2",
        text: "Hold position and charge main cannon.",
        nextNodeId: "cannon",
      },
      {
        id: "3",
        text: "Hack their comms frequency.",
        nextNodeId: "hack",
      },
    ],
  },
  drones: {
    id: "drones",
    text: "COMMAND EXECUTED: DRONE SWARM DEPLOYED.\n\nThe swarm moves like a liquid silver cloud. They engage the enemy fighters. Explosions bloom silently in the vacuum. You've bought some time, but their capital ship is charging its weapon.",
    choices: [
      {
        id: "1",
        text: "Focus drone fire on the capital ship's bridge.",
        nextNodeId: "bridge_attack",
      },
      {
        id: "2",
        text: "Recall drones to form a defensive shield.",
        nextNodeId: "defense",
      },
    ],
  },
  cannon: {
    id: "cannon",
    text: "COMMAND EXECUTED: CHARGING MAIN CANNON.\n\nEnergy levels rising... 40%... 70%... 95%...\nWARNING: Enemy missiles detected. Impact imminent in 10 seconds.",
    choices: [
      {
        id: "1",
        text: "Fire immediately at 95% power!",
        nextNodeId: "fire_early",
      },
      {
        id: "2",
        text: "Divert power to shields and brace for impact.",
        nextNodeId: "defense",
      },
    ],
  },
  hack: {
    id: "hack",
    text: "COMMAND EXECUTED: INITIATING CYBER-WARFARE.\n\nDecrypting... Access granted. You hear their panic. They believe you have reinforcements hiding in the asteroid belt.",
    choices: [
      {
        id: "1",
        text: "Broadcast fake reinforcement signatures.",
        nextNodeId: "bluff",
      },
      {
        id: "2",
        text: "Overload their reactor remotely.",
        nextNodeId: "reactor",
      },
    ],
  },
  bridge_attack: {
    id: "bridge_attack",
    text: "TACTICAL UPDATE: CRITICAL HIT.\n\nThe enemy capital ship drifts listlessly. Their formation breaks. You have achieved tactical superiority.\n\n> SIMULATION COMPLETE\n> RATING: EXCELLENT",
    isEnd: true,
  },
  defense: {
    id: "defense",
    text: "TACTICAL UPDATE: DEFENSIVE POSTURE.\n\nYou survive the initial volley, but your position is compromised. The enemy encircles you.\n\n> SIMULATION FAILED\n> RATING: POOR",
    isEnd: true,
  },
  fire_early: {
    id: "fire_early",
    text: "TACTICAL UPDATE: DIRECT HIT.\n\nThe beam shears through the enemy hull. However, the recoil has damaged your own stabilizers. It's a messy victory, but a victory nonetheless.\n\n> SIMULATION COMPLETE\n> RATING: ACCEPTABLE",
    isEnd: true,
  },
  bluff: {
    id: "bluff",
    text: "TACTICAL UPDATE: ENEMY RETREAT.\n\nDeception successful. The enemy fleet warps out. You won without firing a shot.\n\n> SIMULATION COMPLETE\n> RATING: LEGENDARY",
    isEnd: true,
  },
  reactor: {
    id: "reactor",
    text: "TACTICAL UPDATE: CATASTROPHIC FAILURE.\n\nThe enemy ship explodes with the force of a small sun. The blast wave hits your station. Systems critical.\n\n> SIMULATION FAILED\n> COLLATERAL DAMAGE TOO HIGH",
    isEnd: true,
  },
};
