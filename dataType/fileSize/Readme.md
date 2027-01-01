
# DataTables file size data type

This data type plug-in for DataTables adds ordering, search and rendering support for file sizes in DataTables.


## Installation

To install with npm (substitute with your favorite package manager as you prefer):

```
npm install datatables.net datatables.net-datatype-filesize
```

Then in your Javascript file import both DataTables and this file size data type plugin:

```js
import DataTable from 'datatables.net';
import 'datatables.net-datatype-filesize';
```


## Usage

With the plugin installed, DataTables will now automatically determine if a column has file size data in it and provide correct ordering and search operations for the data.

For example, the following table has a single column which contains a mix of file sizes:

```js
new DataTable('#files-strings', {
	data: [
		['backup.tar.gz', '2.4 GiB'],
		['notes.txt', '840 B'],
		['video.mp4', '750 MiB'],
		['archive.zip', '14.2 KiB']
	],
	columns: [
		{ title: 'File' },
		{ title: 'Size' }
	]
});
```

If your data is not already formatted for display and is just a `Number`, this data type plugin adds a `fileSize()` renderer to DataTables, which can be used to display the data in a human readable format as follows:

```js
new DataTable('#files-binary', {
	data: [
		['backup.tar.gz', 2576980378], // -> 2.4 GiB
		['notes.txt', 840],            // -> 840 B
		['video.mp4', 786432000],      // -> 750 MiB
		['archive.zip', 14541]         // -> 14.2 KiB
	],
	columns: [
		{ title: 'File' },
		{ title: 'Size', render: DataTable.render.fileSize() }
	]
});
```

Note that the rendering function accepts two parameters (both of which are optional):

1. `number` - 1000 or 1024, to determine if SI or IEC will be used. Default 1024.
2. `number` - The precision for the number to show the end user (i.e. decimal places for the magnitude used). Default 1.
