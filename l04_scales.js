//
// This javascript example refactors l04.js to use scales
//
// Author: Joshua Levine
// Date: February 2, 2026
//
////////////////////////////////////////////////////////////////


let svg3 = d3.select("#div3").append("svg")

svg3
   .attr("width", 400)
   .attr("height", 400)

let cxScale = d3.scaleLinear().domain([0,4]).range([50,250])
let cyScale = d3.scaleLinear().domain([0,1]).range([100,300])


//Third attempt: using a d3 data join + scales
svg3.selectAll("circle")
    .data(dataY)
    .enter()
    .append("circle")
    .attr("cx",function(d,i) {
       return cxScale(i);
       //return 50 * (i+1)
     })
    .attr("cy",function(d) {
       return cyScale(d)
       //return Math.round(100+200*d)
    })
    .attr("r",10)
    .attr("fill", "black")

