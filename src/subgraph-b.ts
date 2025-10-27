import { gql } from 'graphql-tag';
import { run } from './common';

// The GraphQL schema
const typeDefs = gql`
  extend schema @link(url: "https://specs.apollo.dev/federation/v2.11", import: ["@key", "@shareable"])

  type Cart {
    id: ID!
    deliveryMethod: String!
    lineItems: [LineItem!]!
  }

  type LineItem @key(fields: "id", resolvable: false) {
    id: ID!
    productType: String!
    quantity: Int!
  }

  extend type Query {
    currentCart: Cart!
  }
`;

// A map of functions which return data for the schema.
const resolvers = {
  Query: {
    currentCart: () => ({
      id: '1',
      deliveryMethod: 'home-delivery',
      lineItems: [
        { id: '1', productType: 'Sunglass', quantity: 2 },
        { id: '2', productType: 'Frame', quantity: 1 },
      ],
    }),
  },
};

export const runB = () => run(typeDefs, resolvers, 3002, 'SubgraphB');
