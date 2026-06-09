const { createClient }  = require('redis');
console.log(process.env.REDIS_PASS);

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-12058.crce217.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 12058
    }
});


module.exports = redisClient;