## Qdrant Account

1. Setup the Qdrant Account.
2. Create a Cluster.
3. Setup the project - empty repo
4. npm init
5. Create .env file and paste the Qdrant Api_key and Host there.
6. npm install @qdrant/js-client-rest
7. npm i -D @types/node
8. Add node type in tsconfig
9. Create a collection which is named as items
10. Build points array out of data
11. Upsert points to the collection
12. npm install dotenv and add import "dotenv/config"
13. Run the code and you can see collection in the qdrant dashboard

## RAG Project

1. Create our knowledge base (some .txt files)
2. Document Loading
3. Chunking
4. Create Embeddings
5. Store the embeddings into the vector database
6. Create query
7. Create Embeddings
8. Retrive relevant chunks from vector DB
9. Pass the chunks and query into LLM
10. Generate the final response for our query
