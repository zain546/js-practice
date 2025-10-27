// class YoutubeChannel{
//     constructor(name){
//         this.subscribers = [];
//         this.name = name;
//     }

//     subscribe(user){
//         this.subscribers.push(user);
//         console.log(`${user.name} has subscribed to the channel ${this.name}`);
//         console.log(`${user.name} has subscribed to the channel`);
//     }

//     unsubscribe(user){
//         this.subscribers = this.subscribers.filter(subscriber => subscriber !== user);
//         console.log(`${user.name} has unsubscribed from the channel ${this.name}`);
//     }

//     notifySubscribers(video){
//         this.subscribers.forEach(subscriber => subscriber.update(video));
//     }

// }

// class User{
//     constructor(name){
//         this.name = name;
//     }

//     update(video){
//         console.log(`Notified ${this.name} about new video: ${video}`);
//     }
// }

// let channel = new YoutubeChannel("Coding Channel");
// let user1 = new User("John");
// let user2 = new User("Jane");
// channel.subscribe(user1);
// channel.subscribe(user2);
// channel.unsubscribe(user1);
// channel.notifySubscribers("New Video");


function CreatePencil(){
    this.name = "Pencil";
    this.price = 10;
    this.color = "Black";
    this.shape = "Round";
    CreatePencil.prototype.write = function(){
        console.log("Writing with a Pencil");
    }
}

let pencil = new CreatePencil();
console.log(pencil);
// console.log(pencil.write());

//class
class CreatePencil1{
    constructor(name,price,color,shape){
        this.name = name;
        this.price = price;
        this.color = color;
        this.shape = shape;
        
    }
    write(){
        console.log("Writing with a Pencil");
    }
}

let pencil1 = new CreatePencil1("Pencil",10,"Black","Round");
console.log(pencil1);
// console.log(pencil1.write());