declare module "react-plotly.js" {
  import { Component } from "react";

  interface PlotParams {
    data: Plotly.Data[];
    layout?: Partial<Plotly.Layout>;
    config?: Partial<Plotly.Config>;
    frames?: Plotly.Frame[];
    style?: React.CSSProperties;
    className?: string;
    useResizeHandler?: boolean;
    onInitialized?: (
      figure: Readonly<{ data: Plotly.Data[]; layout: Partial<Plotly.Layout> }>,
      graphDiv: HTMLElement
    ) => void;
    onUpdate?: (
      figure: Readonly<{ data: Plotly.Data[]; layout: Partial<Plotly.Layout> }>,
      graphDiv: HTMLElement
    ) => void;
    onPurge?: (
      figure: Readonly<{ data: Plotly.Data[]; layout: Partial<Plotly.Layout> }>,
      graphDiv: HTMLElement
    ) => void;
    onError?: (err: Error) => void;
    onClick?: (event: Plotly.PlotMouseEvent) => void;
    onHover?: (event: Plotly.PlotMouseEvent) => void;
    onUnhover?: (event: Plotly.PlotMouseEvent) => void;
    onSelected?: (event: Plotly.PlotSelectionEvent) => void;
    onRelayout?: (event: Plotly.PlotRelayoutEvent) => void;
    revision?: number;
  }

  export default class Plot extends Component<PlotParams> {}
}

declare namespace Plotly {
  interface Data {
    x?: (number | string | Date)[];
    y?: (number | string | Date | null)[];
    z?: (number | string | Date)[][];
    type?: string;
    mode?: string;
    name?: string;
    text?: string | string[];
    marker?: Partial<{
      color: string | string[];
      size: number | number[];
      opacity: number;
      symbol: string;
      line: Partial<{ color: string; width: number }>;
    }>;
    line?: Partial<{
      color: string;
      width: number;
      dash: string;
      shape: string;
    }>;
    fill?: string;
    fillcolor?: string;
    hovertemplate?: string;
    hoverinfo?: string;
    connectgaps?: boolean;
    [key: string]: unknown;
  }

  interface Layout {
    autosize?: boolean;
    height?: number;
    width?: number;
    title?: string | Partial<{ text: string; font: Partial<Font> }>;
    margin?: Partial<{ l: number; r: number; t: number; b: number; pad: number }>;
    paper_bgcolor?: string;
    plot_bgcolor?: string;
    font?: Partial<Font>;
    xaxis?: Partial<Axis>;
    yaxis?: Partial<Axis>;
    legend?: Partial<Legend>;
    barmode?: string;
    hovermode?: string | boolean;
    showlegend?: boolean;
    [key: string]: unknown;
  }

  interface Config {
    responsive?: boolean;
    displayModeBar?: boolean;
    displaylogo?: boolean;
    modeBarButtonsToRemove?: string[];
    scrollZoom?: boolean;
    staticPlot?: boolean;
    [key: string]: unknown;
  }

  interface Font {
    family: string;
    size: number;
    color: string;
  }

  interface Axis {
    title?: string | Partial<{ text: string; font: Partial<Font> }>;
    tickfont?: Partial<Font>;
    gridcolor?: string;
    zeroline?: boolean;
    zerolinecolor?: string;
    dtick?: number | string;
    [key: string]: unknown;
  }

  interface Legend {
    orientation?: string;
    yanchor?: string;
    y?: number;
    xanchor?: string;
    x?: number;
    font?: Partial<Font>;
    [key: string]: unknown;
  }

  interface Frame {
    name: string;
    data: Data[];
    group?: string;
    [key: string]: unknown;
  }

  interface PlotMouseEvent {
    points: Array<{
      x: number | string;
      y: number | string;
      pointNumber: number;
      curveNumber: number;
      data: Data;
      [key: string]: unknown;
    }>;
    event: MouseEvent;
  }

  interface PlotSelectionEvent {
    points: Array<{
      x: number | string;
      y: number | string;
      pointNumber: number;
      curveNumber: number;
    }>;
  }

  interface PlotRelayoutEvent {
    [key: string]: unknown;
  }
}
