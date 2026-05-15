 function calculateRelationShipBetween(fromPerson, toPerson) {

	// Same person
	if (fromPerson == toPerson) {
		return "same person"
	}

	// Find common ancestor
	let commonAncestor = findCommonAncestor(fromPerson, toPerson)

	// No shared ancestor
	if (!commonAncestor) {
		return "not related"
	}

	// Distance to common ancestor
	let aDepth = fromPerson.depthToAncestor(commonAncestor)
	let bDepth = toPerson.depthToAncestor(commonAncestor)

	// Parent / Child
	if (aDepth == 0 && bDepth == 1) {
		return "parent"
	}

	if (aDepth == 1 && bDepth == 0) {
		return "child"
	}

	// Grandparent / Grandchild
	if (aDepth == 0 && bDepth == 2) {
		return "grandparent"
	}

	if (aDepth == 2 && bDepth == 0) {
		return "grandchild"
	}

	// Great Grandparents
	if (aDepth == 0 && bDepth >= 3) {

		let greats = bDepth - 2

		return "great ".repeat(greats) + "grandparent"
	}

	// Great Grandchildren
	if (aDepth >= 3 && bDepth == 0) {

		let greats = aDepth - 2

		return "great ".repeat(greats) + "grandchild"
	}

	// Siblings
	if (aDepth == 1 && bDepth == 1) {
		return "sibling"
	}

	// Aunt / Uncle
	if (aDepth == 1 && bDepth >= 2) {

		let greats = bDepth - 2

		if (greats == 0) {
			return "aunt/uncle"
		}

		return "great ".repeat(greats) + "aunt/uncle"
	}

	// Niece / Nephew
	if (aDepth >= 2 && bDepth == 1) {

		let greats = aDepth - 2

		if (greats == 0) {
			return "niece/nephew"
		}

		return "great ".repeat(greats) + "niece/nephew"
	}

	 
	if (aDepth >= 2 && bDepth >= 2) {

		let cousinLevel = Math.min(aDepth, bDepth) - 1

		let removed = Math.abs(aDepth - bDepth)

		let cousinName = ""
 
		if (cousinLevel == 1) {
			cousinName = "first cousin"
		}
		else if (cousinLevel == 2) {
			cousinName = "second cousin"
		}
		else if (cousinLevel == 3) {
			cousinName = "third cousin"
		}
		else if (cousinLevel == 4) {
			cousinName = "fourth cousin"
		}
		else if (cousinLevel == 5) {
			cousinName = "fifth cousin"
		}
		else if (cousinLevel == 6) {
			cousinName = "sixth cousin"
		}
		else if (cousinLevel == 7) {
			cousinName = "seventh cousin"
		}
		else {
			cousinName = cousinLevel + "th cousin"
		}

		// Removed relationships
		if (removed == 1) {
			cousinName += " once removed"
		}
		else if (removed == 2) {
			cousinName += " twice removed"
		}
		else if (removed > 2) {
			cousinName += " " + removed + "x removed"
		}

		return cousinName
	}

	return "distant relative"
}



 
function findCommonAncestor(a, b) {

	let aAncestors = [a, ...a.getLineage()]
	let bAncestors = [b, ...b.getLineage()]

	for (let i = 0; i < aAncestors.length; i++) {

		let ancestorA = aAncestors[i]

		for (let j = 0; j < bAncestors.length; j++) {

			let ancestorB = bAncestors[j]

			if (ancestorA == ancestorB) {
				return ancestorA
			}
		}
	}

	return null
}

 
function findOrginalPerson(relatives) {

	for (let i = 0; i < relatives.length; i++) {

		let person = relatives[i]

		if (!person.parent) {
			return person
		}
	}

	return null
}