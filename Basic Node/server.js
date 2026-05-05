// create a server that run in port

// http and https
import chalk from "chalk";
import http from "http";

// route for homepage
// req ==> data send bu user
// res ==> data send by server
const server =  http.createServer((req, res)=>{
    console.log(req);
    res.end("Hello, World !!");
})

server.listen(3000, ()=>{
    // console.log(chalk.bgWhiteBright.bold("Server is running on port 3000"));
    // console.log(chalk.blue('Hello', 'World!', 'Foo', 'bar', 'biz', 'baz'));
    // console.log(chalk.red('Hello', chalk.underline.bgBlue('world') + '!'));
    // console.log(chalk.green(
    //     'I am a green line ' +
    //     chalk.blue.underline.bold('with a blue substring') +
    //     ' that becomes green again!'
    // ));
    // console.log(`
    //     CPU: ${chalk.red('90%')}
    //     RAM: ${chalk.green('40%')}
    //     DISK: ${chalk.yellow('70%')}
    //     `);
    console.log(chalk.bgWhiteBright.bold("Server is running on port 3000"));
})