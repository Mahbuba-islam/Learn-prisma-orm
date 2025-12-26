import { prisma } from "./lib/prisma";

async function run(){
    // const createUser = await prisma.user.create({
    //     data:{
    //         name: "Mahbuba",
    //         email: "mahbubaIslam@gmail.com"
    //     }
    // })

    // console.log('createdUser', createUser);

    //create post for user id = 1

    // const createPost = await prisma.post.create({
    //     data:{
    //         title:"This is title",
    //         content:"this is big content",
    //         userId:1
    //     }
    // })

    // console.log('createdpost', createPost);


    //creted profile

    // const createProfile = await prisma.profile.create({
    //     data:{
    //         bio:"software enginerr",
    //         userId:1
    //     }
    // })

    // console.log('createdProfile', createProfile);



    // retrive all user
    const users = await prisma.user.findMany({
        // include:{
        //     posts:true,
        //     profile:true
        // }
        select : {
            id : true,
            name:true,
            email:true,
            posts: true,
            profile:true
        }
    })
    console.dir(users, {depth:Infinity});
}

run()