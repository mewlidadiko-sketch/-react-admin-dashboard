import { useTheme, useMediaQuery } from "@mui/material";
import { Choropleth } from "@nivo/geo";
import { geoFeatures } from "../data/mockGeoFeatures";
import { tokens } from "../theme";
import { mockGeographyData as data } from "../data/mockData";

const Geography = ({ isDashboard = false }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const isMobile = useMediaQuery("(max-width:600px)");

  const greyColor = colors.grey;
  const primaryColor = colors.primary;
  const mapDomain = new Array(0, 1000000);
  const mapRotation = new Array(0, 0, 0);
  const mapTranslation = isDashboard ? new Array(0.49, 0.6) : new Array(0.5, 0.5);

  return (
    <Choropleth
      width={isDashboard ? 300 : isMobile ? 350 : 950}
      height={isDashboard ? 200 : isMobile ? 300 : 520}
      data={data || new Array()}
      features={geoFeatures?.features || new Array()}
      colors="nivo"
      theme={{
        axis: {
          domain: {
            line: {
              stroke: greyColor,
            },
          },
          legend: {
            text: {
              fill: greyColor,
            },
          },
          ticks: {
            line: {
              stroke: greyColor,
              strokeWidth: 1,
            },
            text: {
              fill: greyColor,
            },
          },
        },
        legends: {
          text: {
            fill: greyColor,
          },
        },
        tooltip: {
          container: {
            color: primaryColor,
          },
        },
      }}
      margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
      domain={mapDomain}
      unknownColor="#666666"
      label="properties.name"
      valueFormat=".2s"
      projectionScale={isDashboard ? 40 : isMobile ? 75 : 150}
      projectionTranslation={mapTranslation}
      projectionRotation={mapRotation}
      borderWidth={1.5}
      borderColor="#ffffff"
      legends={
        !isDashboard && !isMobile
          ? new Array({
              anchor: "bottom-left",
              direction: "column",
              justify: true,
              translateX: 20,
              translateY: -100,
              itemsSpacing: 0,
              itemWidth: 94,
              itemHeight: 18,
              itemDirection: "left-to-right",
              itemTextColor: greyColor,
              itemOpacity: 0.85,
              symbolSize: 18,
              effects: new Array({
                on: "hover",
                style: {
                  itemTextColor: "#ffffff",
                  itemOpacity: 1,
                },
              }),
            })
          : undefined
      }
    />
  );
};

export default Geography;
