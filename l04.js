//
// This javascript example refactors l03.js for d3.js.
// Assumes that dataY is maintained from l03.js
//
// Author: Joshua Levine
// Date: January 28, 2026
//
////////////////////////////////////////////////////////////////


let svg2 = d3.select("#div2").append("svg")

svg2
   .attr("width", 400)
   .attr("height", 400)

//First attempt: direct translation with a loop.  Not very d3-like
/*
for (let i=0; i<dataX.length; i++) {
   svg2.append("circle")
       .attr("cx",50*dataX[i])
       .attr("cy",Math.round(100+200*dataY[i]))
       .attr("r",10)
       .attr("fill", "black")
}
*/

//Second attempt: using a d3 data join
let circles = svg2.selectAll("circle")
    .data(dataY)
    .enter()
    .append("circle")
    .attr("cx",function(d,i) {
       return 50 * (i+1)
     })
    .attr("cy",function(d) {
       return Math.round(100+200*d)
    })
    .attr("r",10)
    .attr("fill", "black")

//Doing a data update / transition
let dataY2 = [0.2,0.4,0.6,0.8,1.0]
let dataY3 = [0.2,0.4,0.6]
let dataY4 = [0.2,0.4,0.6,0.8,1.0,1.2,1.4]


//update only 

svg2.selectAll("circle")
    .data(dataY2)
    .transition()
    .duration(3000)
    .attr("cy",function(d) {
       return 400-Math.round(100+200*d)
    })


//exit + update
/*
circles = svg2.selectAll("circle")
    .data(dataY3)

circles.exit()
    .transition()
    .duration(3000)
    .remove()

circles
    .transition()
    .duration(5000)
    .attr("cy",function(d) {
       return 400-Math.round(100+200*d)
    })
*/

//enter + merge + update
/*
svg2.selectAll("circle")
    .data(dataY4)
    .enter()
    .append("circle")
    .attr("r",10)
    .attr("fill", "black")
    .merge(circles)
    .transition()
    .duration(3000)
    .attr("cx",function(d,i) {
       return 50 * (i+1)
     })
    .attr("cy",function(d) {
       return 400-Math.round(100+200*d)
    })
*/
