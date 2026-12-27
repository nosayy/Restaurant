// Pricing can be changed only for known categories and supported tiers.
// Accepted orders keep the originally quoted amount.
function setCategoryPrice(category,level){
 if(!Object.hasOwn(PRICE_CATEGORIES,category)||![0,1,2].includes(level)||(category==='bakery'&&!S.up.bakery))return false;
 S.prices[category]=level;store(1);return true;
}
function waitRating(remaining,initial){
 const fraction=Math.max(0,Math.min(1,remaining/Math.max(1,initial)));
 return fraction>=.65?5:fraction>=.35?4:fraction>=.1?3:2;
}
function recordReview(stars){
 S.reviewCount++;S.reviewStars+=integer(stars,3,1,5);
}
function serveTable(t){
 t.rating=waitRating(t.w,t.patience||GUESTS[guestType(t.guest)].patience+(RECIPE_BONUS[t.f]?20:0));
 t.s=3;t.w=6;S.rep++;
}
