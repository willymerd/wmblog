import { defineType, defineField } from 'sanity';

export const chartBlock = defineType({
  name: 'chartBlock',
  title: 'Chart Block',
  type: 'object',
  icon: () => '📊',
  fields: [
    defineField({
      name: 'title',
      title: 'Chart Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'chartType',
      title: 'Chart Type',
      type: 'string',
      options: {
        list: [
          { title: 'Bar Chart', value: 'bar' },
          { title: 'Line Chart', value: 'line' },
          { title: 'Pie Chart', value: 'pie' },
          { title: 'Doughnut Chart', value: 'doughnut' },
          { title: 'Area Chart', value: 'area' },
          { title: 'Scatter Plot', value: 'scatter' },
        ],
        layout: 'dropdown',
      },
      initialValue: 'bar',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'labels',
      title: 'Labels',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'X-axis labels (e.g., months, categories)',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'datasets',
      title: 'Datasets',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Dataset',
          fields: [
            {
              name: 'label',
              title: 'Dataset Label',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'data',
              title: 'Data Points',
              type: 'array',
              of: [{ type: 'number' }],
              validation: (Rule) => Rule.required().min(1),
            },
            {
              name: 'backgroundColor',
              title: 'Background Color',
              type: 'string',
              description: 'CSS color value (e.g., "#3B82F6", "rgba(59, 130, 246, 0.5)")',
              initialValue: '#3B82F6',
            },
            {
              name: 'borderColor',
              title: 'Border Color',
              type: 'string',
              description: 'CSS color value for borders/lines',
              initialValue: '#3B82F6',
            },
            {
              name: 'borderWidth',
              title: 'Border Width',
              type: 'number',
              initialValue: 1,
              validation: (Rule) => Rule.min(0).max(10),
            },
          ],
          preview: {
            select: {
              label: 'label',
              data: 'data',
            },
            prepare(selection) {
              const { label, data } = selection;
              const dataLength = data ? data.length : 0;
              return {
                title: label || 'Unnamed Dataset',
                subtitle: `${dataLength} data points`,
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'options',
      title: 'Chart Options',
      type: 'object',
      fields: [
        {
          name: 'responsive',
          title: 'Responsive',
          type: 'boolean',
          initialValue: true,
        },
        {
          name: 'maintainAspectRatio',
          title: 'Maintain Aspect Ratio',
          type: 'boolean',
          initialValue: true,
        },
        {
          name: 'showLegend',
          title: 'Show Legend',
          type: 'boolean',
          initialValue: true,
        },
        {
          name: 'legendPosition',
          title: 'Legend Position',
          type: 'string',
          options: {
            list: [
              { title: 'Top', value: 'top' },
              { title: 'Bottom', value: 'bottom' },
              { title: 'Left', value: 'left' },
              { title: 'Right', value: 'right' },
            ],
          },
          initialValue: 'top',
          hidden: ({ parent }) => !parent?.showLegend,
        },
        {
          name: 'showTooltips',
          title: 'Show Tooltips',
          type: 'boolean',
          initialValue: true,
        },
        {
          name: 'animationDuration',
          title: 'Animation Duration (ms)',
          type: 'number',
          initialValue: 1000,
          validation: (Rule) => Rule.min(0).max(5000),
        },
      ],
      initialValue: {
        responsive: true,
        maintainAspectRatio: true,
        showLegend: true,
        legendPosition: 'top',
        showTooltips: true,
        animationDuration: 1000,
      },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Optional description or caption for the chart',
    }),
    defineField({
      name: 'dataSource',
      title: 'Data Source',
      type: 'string',
      description: 'Optional attribution for data source',
      placeholder: 'Source: Company Analytics, 2024',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      chartType: 'chartType',
      datasets: 'datasets',
    },
    prepare(selection) {
      const { title, chartType, datasets } = selection;
      const datasetCount = datasets ? datasets.length : 0;
      
      const chartEmojis = {
        bar: '📊',
        line: '📈',
        pie: '🥧',
        doughnut: '🍩',
        area: '📉',
        scatter: '🔵',
      };
      
      return {
        title: title || 'Untitled Chart',
        subtitle: `${chartType.charAt(0).toUpperCase() + chartType.slice(1)} chart with ${datasetCount} dataset(s)`,
        media: () => chartEmojis[chartType as keyof typeof chartEmojis] || '📊',
      };
    },
  },
});