import assert from 'assert';

describe('API', () => {
  it('should return a 200 response', async () => {
    const response = await fetch('http://localhost:3000/api/calculate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ expression: '2+2' }),
    });
    assert.equal(response.status, 200);
  });

  it('should return the correct result', async () => {
    const response = await fetch('http://localhost:3000/api/calculate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ expression: '2+2' }),
    });
    const data = await response.json();
    assert.equal(data.result, 4);
  });
});