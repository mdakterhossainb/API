function createcounter(params) {
    let count = 0;
    return {
        increament: function (params) {
            count++;
        },
        decreament: function (params) {
            count--;
        },
        getcount: function (params) {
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
