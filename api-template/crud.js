const AWS = require('aws-sdk');
const dynamoDb = new AWS.DynamoDB.DocumentClient({
  region: "localhost",
  endpoint: "http://localhost:8000",
  accessKeyId: "fakeMyKeyId",
  secretAccessKey: "fakeSecretAccessKey",
});




const create = async (event, context) => {
    const params = {
        TableName: 'Users',
        Item: {
            PK: 'USER#1',
            name: 'New User'
        }
    };
    try {
        await dynamoDb.put(params).promise();
        return {
            statusCode: 200,
            body: JSON.stringify({ message: 'Resource created' })
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Could not create resource' })
        };
    }
};

const read = async (event, context) => {
    const params = {
        TableName: 'Users',
        KeyConditionExpression: 'PK = :pk',
        ExpressionAttributeValues: {
            ':pk': 'USER#1'
        }
    };
    try {
        const res = await dynamoDb.query(params).promise();
        return {
            statusCode: 200,
            body: JSON.stringify(res.Items)
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Could not retrieve resource' })
        };
    }
};

const update = async (event, context) => {
    const params = {
        TableName: 'Users',
        Key: {
            PK: 'USER#1'
        },
        UpdateExpression: 'SET #name = :name',
        ExpressionAttributeNames: {
            '#name': 'name'
        },
        ExpressionAttributeValues: {
            ':name': 'Updated Name'
        }
    };
    try {
        await dynamoDb.update(params).promise();
        return {
            statusCode: 200,
            body: JSON.stringify({ message: 'Resource updated' })
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Could not update resource' })
        };
    }
};

const del = async (event, context) => {
    const params = {
        TableName: 'Users',
        Key: {
            PK: 'USER#1'
        }
    };
    try {
        await dynamoDb.delete(params).promise();
        return {
            statusCode: 200,
            body: JSON.stringify({ message: 'Resource deleted' })
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Could not delete resource' })
        };
    }
};

//const name = async (event, context) => {
    //const {firstName = 'firstName', lastName = 'lastName'} = JSON.parse(event.body);
    //return {
        //"statusCode": 200,
        //"body": JSON.stringify({ 'message': `Hola ${firstName} ${lastName} bienvenido al curso de serverless framework en aws`})
    //}
//}

module.exports = {
    read,
    create,
    update,
    del
}