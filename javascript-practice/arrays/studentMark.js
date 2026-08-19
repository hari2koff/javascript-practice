// Studen mark analyzer 

const studentName = "Hari";
const age = 21;
const marks = [85, 72, 91, 64, 78];


console.log(`Name:${studentName}, Age:${age}`);

// didn't learn loop so can't use it to loop over the array and take sum for now i am using the excat value for the further step

const totalMarks =390;
console.log(totalMarks);

//avg

const avgMark = totalMarks/marks.length;
console.log(avgMark);

// pass or no pass

if (avgMark >= 50){
    console.log(`Student passed`);

}else {
    console.log(`Student failed`);

}

// find higest and lowest mark 

const maxMark = Math.max(...marks);
const minMark = Math.min(...marks);

console.log(maxMark);
console.log(minMark);

function getGrade(avgMark){
    if (avgMark > 90 ){
        return `Grade: A`;
    }if (avgMark < 90 && avgMark >= 80){
        return `Grade: B`;
    }if (avgMark < 80 && avgMark >= 70 ){
        return `Grade: C`;
    }if (avgMark < 70 && avgMark >= 60){
        return `Grade: D`;
    }else {
        return `Grade: F`;
    }
}

console.log(marks.push(88));
console.log(marks.pull());
console.log(marks.shift());
console.log(marks.unshift(99));

