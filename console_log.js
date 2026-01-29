d3.selectAll('circle')
document.querySelectorAll("circle")
document.getElementsByTagName("circle")

let circles = d3.selectAll('circle')
circles.attr("fill", "red")
circles.attr("r", 20)
circles.attr('cx', 50)

let circles = d3.selectAll('circle')
circles
    .transition()
    .attr("fill", "red")
    .attr("r", 20)
circles
    .transition()
    .duration(5000)
    .attr("fill", "blue")
    .attr("r", 30)
circles
    .transition()
    .duration(5000)
    .attr("cy", () => Math.random()*300)
circles.attr("foo", 50)
circles.attr("R", 40)
circles.append("rect")
let rects = circles.append("rect")
rects.attr("x", 10).attr("y", 10).attr("width", 10).attr("height", 10)
d3.select("svg").append("rect")
circles.transition().attr("foo", "hello")
circles.transition().attr("foo", "40")
circles.transition().duration(5000).attr("foo", "0")


let circles = d3.selectAll("circle")
let rects = circles.append("rect").attr("x", 100).attr("y", 100).attr("width", 10).attr("height", 10).attr("fill", "black")
d3.select("svg").append("rect").attr("x", 100).attr("y", 100).attr("width", 200).attr("height", 200).attr("fill", "black")


let dataY3 = [0,1,2,3,4,5,6,7,8,9]
dataY3.length
svg2.selectAll("circle").data(dataY3)
svg2.selectAll("circle").data(dataY3).enter()
let dataY3 = [0,1,2]
svg2.selectAll("circle").data(dataY3)
svg2.selectAll("circle").data(dataY3).exit()
svg2.selectAll("circle").data(dataY3).exit().remove()
