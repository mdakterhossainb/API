// class createcounter{
//     #count = 0

//         increament:(){
//             this.#count++
//         }
//         decreament:(){
//             this.#count--
//         }
//         getcount:(){
//             return this.#count
//         }

// }
// let counter =new createcounter();
// counter.increament();
// counter.increament();
// counter.increament();
// counter.increament();
// counter.increament();
// counter.increament();
// counter.decreament();
// counter.decreament();
// counter.decreament();
// console.log(counter.getcount());
// newwwwwwwwwwwwwwwwwwwwwww
function createcounter() {
    let count = 0;
    return {
       this.increament=()=> {
            count++;
        },
        this.decreament=()=> {
            count--;
        },
        this.getcount=()=>{
            return count;
        },
    };
}
const counter = createcounter();
counter.increament();
counter.increament();
counter.increament();
counter.increament();
counter.increament();
counter.increament();
counter.decreament();
counter.decreament();
counter.decreament();
console.log(counter.getcount());
