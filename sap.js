const { Client } = require('node-rfc');

// const client = new Client({
//   user: 'YOUR_USER',
//   passwd: 'YOUR_PASSWORD',
//   ashost: 'YOUR_SAP_HOST',
//   sysnr: '00',
//   client: '100',
//   lang: 'EN'
// });

const client = new Client({
    user: "KMAP",
    passwd: "Mugesh@sap13",
    ashost: "172.17.19.18",
    sysnr: "00",
    client: "210",
    lang: "EN"
}
);

async function testConnection() {
    try {
        await client.open();

        const result = await client.call('STFC_CONNECTION', {
            REQUTEXT: 'Hello from Node'
        });

        console.log(result);
    } catch (err) {
        console.error('Error:', err);
    } finally {
        client.close();
    }
}

testConnection();