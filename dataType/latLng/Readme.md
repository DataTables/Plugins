
# DataTables IP address data type

This data type plug-in for DataTables adds ordering, search and rendering support for latitude and longitude data in DataTables.

* `"51.5072, -0.1276"`
* `[51.5072, -0.1276]`
* `{lat: 51.5072, lng: -0.1276}`.


## Installation

To install with npm (substitute with your favorite package manager as you prefer):

```
npm install datatables.net datatables.net-datatype-latlng
```

Then in your Javascript file import both DataTables and this IP address data type plugin:

```js
import DataTable from 'datatables.net';
import 'datatables.net-datatype-latlng';
```


## Usage

With the plugin installed, DataTables will now automatically determine if a column has latitude and longitude data in it and provide correct ordering and search operations for the data.

For example, the following table has as a string containing latitude and longitude - the column is automatically detected as such. Furthermore, because `autoRender` is enabled, the data is displayed in a human readable format automatically.

```js
new DataTable('#locations-auto', {
	autoRender: true,
	data: [
		['London', '51.5072, -0.1276'],
		['Perth', '56.3950, -3.4308'],
		['New York', '40.7128, -74.0060'],
		['Sydney', '-33.8688, 151.2093']
	],
	columns: [
		{ title: 'City' },
		{ title: 'Coordinates' }
	]
});
```

In the following case, the `DataTable.render.latLng` rendering function is used directly, to specify that `dms` format is request, and that the data should be linked to OpenStreetMap, to display a map of the coordinates when the end user clicks on it.

```js
new DataTable('#locations-dms', {
	data: [
		['London', [51.5072, -0.1276]],
		['Perth', { lat: 56.395, lng: -3.4308 }],
		['New York', { type: 'Point', coordinates: [-74.006, 40.7128] }],
		['Sydney', '-33.8688, 151.2093']
	],
	columns: [
		{ title: 'City' },
		{ title: 'Coordinates', render: DataTable.render.latLng('dms', true) }
	]
});
```

The configuration of the rendering function is done with two parameters, both of which are optional:

1. Display type: `-type string` - 'hemisphere' | 'decimal' | 'dms' (default 'hemisphere')
2. Link: `-type boolean` (default `false`). If true, a link will be created to OpenStreetMap for the coordinate given.
