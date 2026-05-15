const TOP_Y = 50
const VERTICAL_GAP = 50

// Draw family tree
function drawFamilyTree(relatives) {

	let originalPerson = findOrginalPerson(relatives)

	if (originalPerson) {
		drawParentAndChildren(
			originalPerson,
			relatives,
			0,
			windowWidth / 2,
			windowWidth
		)
	}
	else {
		print("No original person found")
	}
}


// Recursively draw parent and children
function drawParentAndChildren(parent, relatives, level, x, width) {

	let y = TOP_Y + level * VERTICAL_GAP

	let children = parent.findChildren(relatives)

	let n = children.length

	let xGap = width / n
	let xStart = x - width / 2

	children.forEach((child, i) => {

		let childX = xStart + xGap * (i + 0.5)

		drawParentAndChildren(
			child,
			relatives,
			level + 1,
			childX,
			xGap
		)

		push()

		stroke('blue')

		line(
			x,
			y,
			childX,
			TOP_Y + (level + 1) * VERTICAL_GAP
		)

		pop()
	})

	parent.draw(x, y)
}


// Draw relationship arrow
function drawRelationshipBetween(fromPerson, toPerson) {

	if (fromPerson.drawPosition && toPerson.drawPosition) {

		drawArrow(
			fromPerson.drawPosition,
			toPerson.drawPosition.sub(fromPerson.drawPosition),
			'red'
		)
	}
}


// Draw arrow
function drawArrow(base, vec, myColor) {

	push()

	stroke(myColor)
	strokeWeight(3)

	fill(myColor)

	translate(base.x, base.y)

	line(0, 0, vec.x, vec.y)

	rotate(vec.heading())

	let arrowSize = 7

	translate(vec.mag() - arrowSize, 0)

	triangle(
		0,
		arrowSize / 2,
		0,
		-arrowSize / 2,
		arrowSize,
		0
	)

	pop()
}