import { graphql, useStaticQuery } from "gatsby";

export const usePhotoGallery = () => {
  const { photos2026, drawings } = useStaticQuery<Queries.photoGalleryQuery>(
    graphql`
      query photoGallery {
        photos2026: allFile(
          filter: { relativeDirectory: { eq: "photos-2026" } }
          sort: { relativePath: ASC }
        ) {
          nodes {
            id
            relativePath
            publicURL
            childImageSharp {
              gatsbyImageData(width: 270, height: 200)
              original {
                height
                width
              }
            }
          }
        }

        drawings: allFile(
          filter: { relativeDirectory: { eq: "drawings" } }
          sort: { relativePath: ASC }
        ) {
          nodes {
            id
            relativePath
            publicURL
            childImageSharp {
              gatsbyImageData(width: 270, height: 200)
              original {
                height
                width
              }
            }
          }
        }
      }
    `,
  );

  return [photos2026.nodes, drawings.nodes];
};
