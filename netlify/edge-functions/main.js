export default async (request, context) => {
  return new Response("سلام! کانفیگ شما با موفقیت فعال شد.", {
    headers: { "content-type": "text/plain;charset=UTF-8" },
  });
};
