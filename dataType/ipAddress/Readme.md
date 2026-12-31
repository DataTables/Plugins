
# DataTables IP address data type

This data type plug-in for DataTables adds ordering, search and rendering support for IP addresses (IPv4 and IPv6) in DataTables.


## Installation

To install with npm (substitute with your favorite package manager as you prefer):

```
npm install datatables.net datatables.net-datatype-ipaddress
```

Then in your Javascript file import both DataTables and this IP address data type plugin:

```js
import DataTable from 'datatables.net';
import 'datatables.net-datatype-ipaddress';
```


## Usage

With the plugin installed, DataTables will now automatically determine if a column has IP address data in it and provide correct ordering and search operations for the data.

For example, the following table has a single column which contains a mix of IPv4 and IPv6 addresses:

```js
new DataTable('#servers', {
	data: [
		['192.168.1.10'],
		['192.168.1.2'],
		['2001:db8::1'],
		['::1']
	],
	columns: [
		{ title: 'IP Address' }
	]
});
```

If your data is not already formatted for display and is just a `Number` (or a `BigInt` for IPv6), this data type plugin adds an `ipAddress()` renderer to DataTables, which van be used as follows:

```js
new DataTable('#numeric-ips', {
	data: [
		[3232235777],                            // -> 192.168.1.1
		[167772161],                             // -> 10.0.0.1
		[0x20010db8000000000000000000000001n],   // -> 2001:db8::1
		[1n]                                     // -> ::1
	],
	columns: [
		{
			title: 'IP Address',
			render: DataTable.render.ipAddress()
		}
	]
});
```
