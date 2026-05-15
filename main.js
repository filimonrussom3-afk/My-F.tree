let russom = new Person ('Russom')
let kudus = new Person ('Kudus',russom)
let merhawit = new Person ('Merhawit', russom)
let bethlehem = new Person ('Bethlehem', merhawit)
let abel = new Person ('Abel', merhawit)
let eyotam = new Person ('Eyotam', merhawit)
let rgaat = new Person ('Rgaat', russom)
let semhar = new Person ('Semhar', rgaat)
let mussie = new Person ('Mussie', russom)
let nahom = new Person ('Nahom', mussie)
let michael = new Person ('Michael', mussie )
let eyasu = new Person ('Eyasu',bethlehem)
let fili = new Person ('Fili', kudus)
let hiyab = new Person ('Hiyab',fili)
let kaleb = new Person ('Kaleb', semhar)
let linda = new Person ('Linda', michael)
let kisanet = new Person ('Kisanet', mussie)
let lwam = new Person ('Lwam', kisanet)
let solomon = new Person ('Solomon', nahom)
let salem = new Person ('Salem', nahom)
let lamek = new Person ('Lamek', hiyab)
let lukas = new Person ('Lukas', abel)
let hermela = new Person ('Hermela', eyotam)
let niyat = new Person ('Niyat', abel)
let bini = new Person ('Bini', linda)
let fili2 = new Person ('Fili', niyat)
let hanibal = new Person ('Hanibal', fili)
let natu = new Person ('Natu', hanibal)


let family = [russom, rgaat, mussie, kudus, merhawit, semhar, michael, nahom, fili, natu, bethlehem, abel, eyotam, linda, kaleb, hiyab, eyasu, kisanet, lwam, solomon, salem, lamek, hanibal, lukas, hermela, niyat, bini, fili2]
function setup() {

	createCanvas(windowWidth, windowHeight)

	drawFamilyTree(family)

	// Select two random people
	let a = random(family)
	let b = random(family)

	// Draw relationship arrow
	drawRelationshipBetween(a, b)

	a.draw()
	b.draw()

	// Print lineage information
	print(`${a.name}'s lineage is '${a.getLineage().map(person => person.name).join(' -> ')}'`)
	print(`${b.name}'s lineage is '${b.getLineage().map(person => person.name).join(' -> ')}'`)

	// Print relationship
	print(`How is ${a.name} related to ${b.name}?`)

	let relationship = calculateRelationShipBetween(a, b)

	print(`${a.name} is the ${relationship} of ${b.name}`)
}