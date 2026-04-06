let person = {saxeli:"eka", asaki:23}
let person1 = [{saxeli:"eka", asaki:23}]
let ricxvebi = [1,2,3,4,5]
let wignebi = [{satauri:"qartuli"},{satauri:"matematika",gamomcemloba:"sulakauli"}]
console.log(person.saxeli)
console.log(ricxvebi[3]) 
console.log(wignebi[1].satauri)
let ricxvi = [12, 14, 15, 6, 7]
ricxvi.push(10)
ricxvi.pop()
ricxvi.unshift(20)
ricxvi.shift()
console.log(ricxvi)
let A = ricxvebi.concat(ricxvi)
console.log(A)
let B = person1.concat(wignebi)
console.log(B)
person.gvari="cercvadze"
console.log(person)
console.log(ricxvi.includes(14))
console.log(ricxvi.indexOf(16)) 
let F = ricxvi.find(n => n > 13)
let F1 =ricxvi.filter(n => n > 13)
console.log(F)
console.log(F1)
