export type EdgeStoryNodeId = string;
export interface EdgeChoice {
  id: string;
  text: string;
  nextNodeId: EdgeStoryNodeId;
  type?: "combat" | "tactic" | "risk";
}
export interface EdgeStoryNode {
  id: EdgeStoryNodeId;
  title: string;
  text: string;
  choices?: EdgeChoice[];
  isEnd?: boolean;
  isDeath?: boolean;
  bgEffect?: "normal" | "danger" | "glitch";
}

export const EDGE_STORY_DATA: Record<EdgeStoryNodeId, EdgeStoryNode> = {
  start: {
    id: "start",
    title: "DEPLOYMENT: HEATHROW FORWARD BASE",
    text: "You wake up with a jolt on a pile of equipment bags. Sergeant Farrell is shouting orders. The invasion force—Mimics—has been spotted on the French coast. Operation Downfall launches in 10 minutes.\n\nYou're strapped into an Exo-Suit you barely know how to operate. The air smells of hydraulic fluid and fear.",
    choices: [
      {
        id: "1",
        text: "Check weapon systems and calibrate HUD.",
        nextNodeId: "calibrate",
        type: "tactic",
      },
      {
        id: "2",
        text: "Look for your squad leader.",
        nextNodeId: "squad",
        type: "risk",
      },
      {
        id: "3",
        text: "Try to disable the safety protocols.",
        nextNodeId: "safety",
        type: "combat",
      },
    ],
  },
  calibrate: {
    id: "calibrate",
    title: "SYSTEM CALIBRATION",
    text: "HUD initialized. Target acquisition online. You feel the weight of the 5.56mm rotary cannon on your arm. It's heavy, but comforting.\n\nThe dropship doors open. The sky is full of flak and fire.",
    choices: [
      {
        id: "1",
        text: "Jump immediately with the first wave.",
        nextNodeId: "beach_death",
        type: "risk",
      },
      {
        id: "2",
        text: "Wait for the second wave to clear the LZ.",
        nextNodeId: "beach_landing",
        type: "tactic",
      },
    ],
  },
  squad: {
    id: "squad",
    title: "SQUAD DISARRAY",
    text: "You find J-Squad. They're terrified. One soldier is vomiting. Another is praying. You try to rally them, but a mortar shell hits the transport. Chaos ensues.",
    choices: [
      {
        id: "1",
        text: "Pull the injured soldier to safety.",
        nextNodeId: "mortar_death",
        type: "risk",
      },
      {
        id: "2",
        text: "Run for the dropship!",
        nextNodeId: "beach_landing",
        type: "combat",
      },
    ],
  },
  safety: {
    id: "safety",
    title: "SAFETY OVERRIDE",
    text: "You hack the suit's limiter. Movement speed increased by 20%. Weapon fire rate unlocked. But the suit is unstable.\n\nThe dropship shakes violently as you descend.",
    choices: [
      {
        id: "1",
        text: "Engage thrusters for a hard landing.",
        nextNodeId: "beach_landing",
        type: "combat",
      },
    ],
  },
  beach_death: {
    id: "beach_death",
    title: "K.I.A. - BEACHHEAD",
    text: "You jump. A Mimic tail-whip slices through your canopy before you even hit the ground. Darkness takes you.",
    isEnd: true,
    isDeath: true,
    bgEffect: "danger",
  },
  mortar_death: {
    id: "mortar_death",
    title: "K.I.A. - BASE CAMP",
    text: "You grab the soldier, but a second shell lands directly on your position. There is no pain, only white light.",
    isEnd: true,
    isDeath: true,
    bgEffect: "danger",
  },
  beach_landing: {
    id: "beach_landing",
    title: "THE BEACH",
    text: "You hit the sand. It's a slaughterhouse. Mimics—spinning whirlwinds of metal and death—are tearing through the lines. An Alpha Mimic (blue glowing) is spotted near a downed dropship.",
    choices: [
      {
        id: "1",
        text: "Charge the Alpha Mimic.",
        nextNodeId: "alpha_fight",
        type: "combat",
      },
      {
        id: "2",
        text: "Flank left through the trenches.",
        nextNodeId: "flank",
        type: "tactic",
      },
    ],
  },
  alpha_fight: {
    id: "alpha_fight",
    title: "CONTACT: ALPHA",
    text: "You unload your cannon into the Alpha. It barely flinches. It lunges at you. You have one Claymore mine left.",
    choices: [
      {
        id: "1",
        text: "Detonate the mine in your hand.",
        nextNodeId: "reset_loop",
        type: "risk",
      },
      {
        id: "2",
        text: "Try to dodge and reload.",
        nextNodeId: "alpha_death",
        type: "tactic",
      },
    ],
  },
  flank: {
    id: "flank",
    title: "THE TRENCHES",
    text: "You move through the smoke. You see a path to the ridge line, but a massive Orange Mimic blocks the way.",
    choices: [
      {
        id: "1",
        text: "Call for an airstrike on your position.",
        nextNodeId: "airstrike_death",
        type: "risk",
      },
      {
        id: "2",
        text: "Engage with melee blade.",
        nextNodeId: "melee_win",
        type: "combat",
      },
    ],
  },
  alpha_death: {
    id: "alpha_death",
    title: "K.I.A. - ALPHA ENCOUNTER",
    text: "You're not fast enough. The Alpha's tentacle pierces your chest armor. You bleed out in the sand.",
    isEnd: true,
    isDeath: true,
    bgEffect: "danger",
  },
  airstrike_death: {
    id: "airstrike_death",
    title: "K.I.A. - FRIENDLY FIRE",
    text: "The airstrike obliterates the Mimic... and you. Tactical error.",
    isEnd: true,
    isDeath: true,
    bgEffect: "danger",
  },
  melee_win: {
    id: "melee_win",
    title: "VICTORY... FOR NOW",
    text: "You slice the Mimic in half. You reach the ridge. You see the Omega in the distance. But a sniper bullet takes you out from nowhere.",
    isEnd: true,
    isDeath: true,
    bgEffect: "danger",
  },
  reset_loop: {
    id: "reset_loop",
    title: "LOOP RESET INITIATED",
    text: "You pull the pin. The explosion mixes your blood with the Alpha's. You feel a strange sensation... like being pulled backward through a tunnel of light.\n\nWAKE UP, MAGGOT!",
    isEnd: true,
    isDeath: false,
    bgEffect: "glitch",
  },
};
