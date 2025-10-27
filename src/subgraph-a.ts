import { gql } from 'graphql-tag';
import { run } from './common';

// The GraphQL schema
const typeDefs = gql`
  extend schema
    @link(
      url: "https://specs.apollo.dev/federation/v2.11"
      import: ["@key", "@context", "@fromContext", "@external", "@shareable", "@interfaceObject", "@requires", "@external"]
    )

  type LineItem @key(fields: "id") {
    id: ID!
    productType: String! @external
    isReturnable: Boolean! @requires(fields: "productType")
  }
`;

// A map of functions which return data for the schema.
const resolvers = {
  LineItem: {
    isReturnable: ({ id, productType }: { id: string; productType: string }) => {
      return id !== '2' && productType !== 'Frame';
    },
  },
};

export const runA = () => run(typeDefs, resolvers, 3001, 'SubgraphA');
