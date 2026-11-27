function scholarship(marks,attendance) {
    if (marks >=80 && attendance >=90 || marks >=90) {
        return"Yes"
        
    }
    return "No"
    
}
console.log(scholarship(85, 95)); // Output: Yes
console.log(scholarship(75, 85)); // Output: No 