export default async function handler(req, res) {
  const ua = (req.headers['user-agent'] || '').toLowerCase();
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  
  const botUAs = [
    'facebookexternalhit', 'facebot', 'facebookbot',
    'adsbot', 'googlebot', 'bingbot', 'twitterbot',
    'linkedinbot', 'slackbot', 'whatsapp', 'telegrambot',
    'crawler', 'spider', 'headless', 'phantom', 'python',
    'curl', 'wget', 'java/', 'apache-httpclient'
  ];
  
  const metaIPs = [
    '66.220.', '69.63.', '69.171.', '173.252.',
    '31.13.', '157.240.', '179.60.', '204.15.'
  ];
  
  const isBot = botUAs.some(b => ua.includes(b));
  const isMeta = metaIPs.some(r => ip.startsWith(r));
  
  if (isBot || isMeta) {
    // Bot/Meta vê página limpa
    res.writeHead(302, { Location: 'https://www.mercadolivre.com.br/sony-playstation-4-slim-500gb-uncharted-4-a-thiefs-end-bundle-cor-preto-onyx-excelente-recondicionado/p/MLB2014104756?pdp_filters=item_id%3AMLB6223179414&from=gshop&matt_tool=91562990&matt_word=&matt_source=google&matt_campaign_id=22090193891&matt_ad_group_id=191545542882&matt_match_type=&matt_network=g&matt_device=c&matt_creative=787871501933&matt_keyword=&matt_ad_position=&matt_ad_type=pla&matt_merchant_id=735098660&matt_product_id=MLB2014104756-product&matt_product_partition_id=2452780900702&matt_target_id=aud-1966490908987:pla-2452780900702&cq_src=google_ads&cq_cmp=22090193891&cq_net=g&cq_plt=gp&cq_med=pla&gad_source=1&gad_campaignid=22090193891&gbraid=0AAAAAD93qcBngu1nvgbj4Wsp3gGCoXJeC&gclid=Cj0KCQjwlqTRBhCBARIsANrkrxhX3xaR0QEhQYCaQiC2TCfq-5z9jzf4GUS8xNIMM5UnOpIHhlX73XkaAnOREALw_wcB' });
  } else {
    // Usuário real vai pra LP
    res.writeHead(302, { Location: 'https://quadrinhos-ten.vercel.app/' });
  }
  
  res.end();
}
