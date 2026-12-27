export type Post = {
  slug: string;
  title: string;
  description: string;
  readingMinutes: number;
  image: { file: string; alt: string };
  introduction: string[];
  sections: { title: string; paragraphs: string[] }[];
};

export const posts: [Post, ...Post[]] = [
  {
    slug: "the-question-you-bring-to-dinner",
    title: "The question you bring to dinner",
    description: "On the conversations that help founders see a difficult decision more clearly.",
    readingMinutes: 4,
    image: { file: "table", alt: "Shared plates and glasses around a candlelit dinner table" },
    introduction: [
      "By the time the plates arrive, you’ve already answered ‘How’s work?’ three times. You’ve given the short version, the version with numbers and the version that ends with ‘We’ll see’. The question you came in with is still there. You have a decision to make on Monday, and you’re fairly sure you know what everyone at work is going to say.",
      "Imagine the decision is whether to close a product you spent two years building. The numbers make a decent case for closing it. You can draw the chart from memory. Halfway through dinner, someone asks who would ring you the morning after it went away. You name a customer. As you explain what she uses it for, you realise you haven’t spoken to her since last spring.",
    ],
    sections: [
      {
        title: "Give people something to ask about",
        paragraphs: [
          "‘We’re rethinking the product’ is a well-practised sentence. Someone can nod along and pass the bread. ‘There are six customers who use it every Friday, and I haven’t asked any of them what they’d do without it’ gives the people around you somewhere to go. They can ask what happens on Fridays, how those six found it and who else is sitting beside them when they use it.",
          "If you’re bringing a question to dinner, try telling the story of one person affected by the decision. Include the awkward detail you usually leave out. A founder who has heard ten accounts of a difficult quarter may still remember a woman who exports the same spreadsheet at four o’clock every Friday. Specifics give other people a way into the part you’re still trying to understand.",
        ],
      },
      {
        title: "Let the advice wait a little",
        paragraphs: [
          "Founders are quick to recognise a familiar problem. That instinct is generous. Someone remembers the year they cut a product line and offers to explain how they did it. Before the story starts, there’s room for another question. Why did you build this thing in the first place? Who on your team is likely to feel they failed if it closes? What might you hear if you gave that customer a call?",
          "A good conversation can hold two decisions in view. You may still close the product on Monday. You can also spend Friday afternoon learning how a person who relies on it gets through her week. The second decision makes the first more informed, and it gives you something concrete to tell the people who put two years into the work.",
        ],
      },
      {
        title: "Come back with the next part",
        paragraphs: [
          "The pleasure of a small table is seeing people again. At the next dinner, someone remembers the customer and asks what she said. You can tell them how she built a Friday routine around an export you put in as a stopgap. You can explain how you kept that one function running during the handover. The person who asked has now heard enough of the story to understand why that mattered to you.",
          "That kind of company takes a few evenings to build. People learn which questions you’ve already answered and which ones you keep circling back to. At a table you return to, you can leave a conversation unfinished. A month later, someone might pick it up right where you left it.",
        ],
      },
    ],
  },
];
