/** The number of chairs in an owner's text: "160" and "160 chairs" are both 160. */
export const seatsOf = (text: string) => Math.max(0, parseInt(text, 10) || 0);
