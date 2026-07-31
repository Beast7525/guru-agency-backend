const mongoose = require('mongoose');

async function run() {
  const uris = {
    "Non-SRV-Encoded-Pass": "mongodb://umauma7525_db_user:Beastgohan%402@ac-zlwof7g-shard-00-00.aminveo.mongodb.net:27017,ac-zlwof7g-shard-00-01.aminveo.mongodb.net:27017,ac-zlwof7g-shard-00-02.aminveo.mongodb.net:27017/myapp?ssl=true&replicaSet=atlas-zqfarb-shard-0&authSource=admin",
    "Non-SRV-Raw-Pass": "mongodb://umauma7525_db_user:Beastgohan@2@ac-zlwof7g-shard-00-00.aminveo.mongodb.net:27017,ac-zlwof7g-shard-00-01.aminveo.mongodb.net:27017,ac-zlwof7g-shard-00-02.aminveo.mongodb.net:27017/myapp?ssl=true&replicaSet=atlas-zqfarb-shard-0&authSource=admin"
  };

  for (const [name, uri] of Object.entries(uris)) {
    console.log(`Testing ${name}...`);
    try {
      const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      console.log(`  => SUCCESS: connected using ${name}`);
      await mongoose.disconnect();
    } catch (err) {
      console.log(`  => FAILURE: ${err.message}`);
    }
  }
}

run();
