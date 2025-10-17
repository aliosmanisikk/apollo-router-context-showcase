import { gql } from 'graphql-tag';
import { run } from './common';

// The GraphQL schema
const typeDefs = gql`
  extend schema
    @link(url: "https://specs.apollo.dev/federation/v2.11", import: ["@key", "@context", "@fromContext", "@external", "@shareable"])

  type Unit @key(fields: "id") {
    id: ID!
    isReturnable(productType: String @fromContext(field: "$lineItemContext { productType }")): Boolean!
  }

  type LineItem @key(fields: "id") @context(name: "lineItemContext") {
    id: ID!
    productType: String! @external
  }
`;

// A map of functions which return data for the schema.
const resolvers = {
  Unit: {
    isReturnable: ({ id }: { id: string }, { productType }: { productType: string }) => {
      console.log('isReturnable called with:', { id, productType });
      return id !== '3' && !(productType === 'Frame');
    },
  },
};

export const runA = () => run(typeDefs, resolvers, 3001, 'SubgraphA');
