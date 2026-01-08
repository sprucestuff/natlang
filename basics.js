class Person{
  constructor(data, beConj){
    this.data=data
    this.objpos = {
      isOP: true,
      owner: this,
    }
    this.possessive = function(t){
      return {
        is:function(k){
          if(k.isOP){
            this.data.ownedBy = k.owner
          }
          this.data[t]=k
        }
      }
    }
    this[beConj] = function(t){
      this.data[t]=true 
    }
    this[beConj+"Not"] = function(t){
      this.data[t]=false 
    }
  }
  
  
}
var I = new Person({},"am")
var my = I.possessive
var mine = I.objpos
