var c = require('../tools/CommonTools.js');
var since = require('jasmine2-custom-message');

var TipGrid = function () {
    var self = this;

    self.validateGrid = function (gridElem, expectedData, name) {
        var gridName = 'nameslessTable';
        if (name) {
            gridName = name;
        }
        var tg = gridElem;
        //Not all of our grids are inside a 'tipgrid' element, but they so far they do all seem to follow the below header/body structure:
        var headers = tg.$('tr.dx-header-row').$$('td');
        var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
        var actualHeaders = [];

        headers.each(function (header) {
            header.getAttribute('innerText').then(function (text) {
                actualHeaders.push(text);
            });
        }).then(function () {
            var actualRows = rows.map(function (tr) {
                var row = {};
                actualHeaders.forEach(function (header, headerIndex) {
                    //headerIndex must be increased by 1 here because xpath node indexes start at 1, not 0
                    //using getAttribute('innerText') instead of getText() because the latter can't grab text for elements that are off screen (some tables are really big)
                    row[header] = tr.element(by.xpath('td[' + (headerIndex + 1) + ']')).getAttribute('innerText');
                });
                return row;
            });
            return actualRows;
        }).then(function (actualRows) {
            since(gridName + ' grid: #{message}').expect(actualRows).toEqual(expectedData);
        });
    };

    self.old_mapHeaders = function (tg) {
        var headers = tg.$('tr.dx-header-row').$$('td');
        var actualHeaders = [];
        headers.each(function (header) {
            header.getAttribute('innerText').then(function (text) {
                actualHeaders.push(text);
            });
        });
        return actualHeaders;
    };

    self.mapHeaders = function (tg) {
        var headers = tg.$('tr.dx-header-row').$$('td');
        var actualHeaders = {};
        headers.each(function (header) {
            header.getAttribute('innerText').then(function (text) {
                header.getAttribute('aria-colindex').then(function (colIndex) {
                    actualHeaders[text] = parseInt(colIndex);
                    // console.log('"'+text+'":',actualHeaders[text]);
                });
            });
        });
        return actualHeaders;
    };

    self.OLD_mapRows = function (rows, headers) {
        //Due to the virtual scrolling issue, do NOT call this method from a test case.
        //Use the more complex self.mapGrid method below to ensure you grab the entire table and not just what is presently visible on screen.
        return rows.map(function (tr) {
            var row = {};
            headers.forEach(function (header, headerIndex) {
                //headerIndex must be increased by 1 here because xpath node indexes start at 1, not 0
                //using getAttribute('innerText') instead of getText() because the latter can't grab text for elements that are off screen (some tables are really big)
                row[header] = tr.element(by.xpath('td[' + (headerIndex + 1) + ']')).getAttribute('innerText');
            });
            return row;
        });
    };

    self.mapRows = function (rows, headers) {
        //Due to the virtual scrolling issue, do NOT call this method from a test case.
        //Use the more complex self.mapGrid method below to ensure you grab the entire table and not just what is presently visible on screen.
        return rows.map(function (tr) {
            var row = {};
            Object.keys(headers).forEach(function (header) {
                //headerIndex must be increased by 1 here because xpath node indexes start at 1, not 0
                //using getAttribute('innerText') instead of getText() because the latter can't grab text for elements that are off screen (some tables are really big)
                row[header] = tr.$('td[aria-colindex="' + headers[header] + '"]').getAttribute('innerText');
            });
            return row;
        });
    };

    self.getLastVisibleRow = function (rows) {
        //Not sure if this works right or not
        return rows.count().then(function (num) {
            return parseInt(num);
        });
    };

    self.getRowIndex = function (row) {
        //This method works perfectly
        return row.getAttribute('aria-rowindex').then(function (index) {
            return parseInt(index);
        });
    };

    self.getVisibleRowIndexes = function (rows) {
        //It seems that this method works perfectly
        var array = [];
        return rows.each(function (row) {
            self.getRowIndex(row).then(function (index) {
                array.push(parseInt(index));
            });
        }).then(function () {
            return array;
        });
    };

    self.mapGrid = function (tg, desiredFirstRow, desiredLastRow) {
        //This method reads a grid from the user provided firstRow to lastRow, then returns the resulting JSON object.
        //If no first row is supplied, it assumes it is 1
        //If no last row is supplied, it will get the last row from the table's aria-row-count
        //If neither first nor last row are supplied, it will do both of the above, therefore mapping the entire grid.

        // var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
        var headers = self.mapHeaders(tg);
        var rowData = [];

        //This is a recursive function that returns a promise with closure to ensure it finishes one iteration before moving on to the next one.
        //This is necessary due to the fact that loops and promises do not play well together because a promise object is returned immediately,
        //thus causing the loop to continue even though the code inside the promise hasn't finished resolving. This forces the code to complete first.
        function mapRowRange(rowData, rowsToMap) {
            rowData = rowData;
            rowsToMap = rowsToMap;
            // console.log('rowsToMap: ', rowsToMap);

            firstRow = Math.min.apply(Math, rowsToMap);
            lastRow = Math.max.apply(Math, rowsToMap);

            return new Promise(function (resolve) {
                    var continueMapping;
                    var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');

                    // c.scrollTo(rows.get(0));

                    self.getVisibleRowIndexes(rows).then(function (visibleRows) {
                        if (rowsToMap.length < 1) {
                            console.log('No rows left to map.');
                            continueMapping = false;
                        } else {
                            continueMapping = true;

                            var lowestVisible = Math.min.apply(Math, visibleRows);
                            var highestVisible = Math.max.apply(Math, visibleRows);
                            var lowestToMap = Math.min.apply(Math, rowsToMap);
                            var highestToMap = Math.max.apply(Math, rowsToMap);

                            // console.log('Rows on screen: ' + lowestVisible + '-' + highestVisible);

                            if (visibleRows.includes(lowestToMap) || visibleRows.includes(highestToMap)) {
                                //Map desired rows
                                // console.log('Still need to map rows: ' + lowestToMap + '-' + highestToMap);

                                //Map any rows that are on screen and also in the rowsToMap array:
                                rows.filter(function (elem) {
                                    return elem.getAttribute('aria-rowindex').then(function (rowIndex) {
                                        return rowsToMap.includes(parseInt(rowIndex));
                                    });
                                }).map(function (tr) {
                                    var row = {};
                                    Object.keys(headers).forEach(function (header) {
                                        //headerIndex must be increased by 1 here because xpath node indexes start at 1, not 0
                                        //using getAttribute('innerText') instead of getText() because the latter can't grab text for elements that are off screen (some tables are really big)
                                        row[header] = tr.$('td[aria-colindex="' + headers[header] + '"]').getAttribute('innerText');
                                    });
                                    return row;
                                }).then(function (newRows) {
                                    rowData = rowData.concat(newRows);
                                    //Remove any rows that were just mapped from the "rowsToMap" array:
                                    rowsToMap = rowsToMap.filter(function (el) {
                                        return !visibleRows.includes(el);
                                    });
                                });

                            } else if (highestVisible < lowestToMap) {
                                //Scroll down
                                // console.log('Scrolling down to get more rows');
                                c.scrollTo(rows.get(visibleRows.length - 1));
                            } else if (lowestVisible > lowestToMap) {
                                //Scroll to top of table
                                // console.log('Scrolling to top of table');
                                self.scrollToTop(tg);
                            }
                        }
                    }).then(function () {
                        // console.log('Mapped ' + rowData.length + ' rows so far');
                        resolve(continueMapping);
                    });
                })
                .then(function (continueMapping) {
                    return continueMapping ?
                        mapRowRange(rowData, rowsToMap) :
                        rowData;
                });
        }

        return self.getLastRow(tg).then(function (actualLastRow) {
            if (actualLastRow == 0) {
                return [];
            } else {
                var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
                c.scrollTo(rows.first());
                // c.scrollTo(rows.last());

                if (desiredFirstRow && (desiredFirstRow < 1 || !Number.isInteger(desiredFirstRow) || desiredFirstRow > actualLastRow || desiredFirstRow > desiredLastRow)) {
                    console.log('Invalid desired first row passed; starting from row 1 instead.');
                    desiredFirstRow = 1;
                }
                if (desiredLastRow && (desiredLastRow > actualLastRow || !Number.isInteger(desiredLastRow) || desiredLastRow < desiredFirstRow)) {
                    console.log('Invalid desired last row passed; mapping until end of table instead.');
                    desiredLastRow = actualLastRow;
                }

                if (desiredFirstRow && desiredLastRow) {
                    console.log('Attempting to map ' + ((desiredLastRow - desiredFirstRow) + 1) + ' rows.');
                    return mapRowRange(rowData, self.populateRowsToMap(desiredFirstRow, desiredLastRow));
                } else if (desiredLastRow) {
                    console.log('Attempting to map ' + desiredLastRow + ' rows.');
                    return mapRowRange(rowData, self.populateRowsToMap(1, desiredLastRow));
                } else if (desiredFirstRow) {
                    console.log('Attempting to map ' + ((actualLastRow - desiredFirstRow) + 1) + ' rows.');
                    return mapRowRange(rowData, self.populateRowsToMap(desiredFirstRow, actualLastRow));
                } else {
                    console.log('Attempting to map ' + actualLastRow + ' rows.');
                    return mapRowRange(rowData, self.populateRowsToMap(1, actualLastRow));
                }
            }
        });
    };



    self.ORIGINAL_WORKING_mapGrid = function (tg, desiredFirstRow, desiredLastRow) {
        //This method reads a grid from the user provided firstRow to lastRow, then returns the resulting JSON object.
        //If no first row is supplied, it assumes it is 1
        //If no last row is supplied, it will get the last row from the table's aria-row-count
        //If neither first nor last row are supplied, it will do both of the above, therefore mapping the entire grid.

        // var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
        var headers = self.mapHeaders(tg);
        var rowData = [];

        //This is a recursive function that returns a promise with closure to ensure it finishes one iteration before moving on to the next one.
        //This is necessary due to the fact that loops and promises do not play well together because a promise object is returned immediately,
        //thus causing the loop to continue even though the code inside the promise hasn't finished resolving. This forces the code to complete first.
        function mapRowRange(rowData, rowsToMap) {
            rowData = rowData;
            rowsToMap = rowsToMap;
            // console.log('rowsToMap: ', rowsToMap);

            firstRow = Math.min.apply(Math, rowsToMap);
            lastRow = Math.max.apply(Math, rowsToMap);

            return new Promise(function (resolve) {
                    var continueMapping;
                    var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');

                    // c.scrollTo(rows.get(0));

                    self.getVisibleRowIndexes(rows).then(function (visibleRows) {
                        if (rowsToMap.length < 1) {
                            console.log('No rows left to map.');
                            continueMapping = false;
                        } else {
                            continueMapping = true;

                            var lowestVisible = Math.min.apply(Math, visibleRows);
                            var highestVisible = Math.max.apply(Math, visibleRows);
                            var lowestToMap = Math.min.apply(Math, rowsToMap);
                            var highestToMap = Math.max.apply(Math, rowsToMap);

                            console.log('Rows on screen: ' + lowestVisible + '-' + highestVisible);

                            if (visibleRows.includes(lowestToMap) || visibleRows.includes(highestToMap)) {
                                //Map desired rows
                                console.log('Still need to map rows: ' + lowestToMap + '-' + highestToMap);

                                //Map any rows that are on screen and also in the rowsToMap array:
                                self.mapRows(
                                    rows.filter(function (elem) {
                                        return elem.getAttribute('aria-rowindex').then(function (rowIndex) {
                                            return rowsToMap.includes(parseInt(rowIndex));
                                        });
                                    }), headers).then(function (newRows) {
                                    rowData = rowData.concat(newRows);
                                    //Remove any rows that were just mapped from the "rowsToMap" array:
                                    rowsToMap = rowsToMap.filter(function (el) {
                                        return !visibleRows.includes(el);
                                    });
                                });

                            } else if (highestVisible < lowestToMap) {
                                //Scroll down
                                console.log('Scrolling down to get more rows');
                                c.scrollTo(rows.get(visibleRows.length - 1));
                            } else if (lowestVisible > lowestToMap) {
                                //Scroll to top of table
                                console.log('Scrolling to top of table');
                                self.scrollToTop(tg);
                            }
                        }
                    }).then(function () {
                        console.log('Mapped ' + rowData.length + ' rows so far');
                        resolve(continueMapping);
                    });
                })
                .then(function (continueMapping) {
                    return continueMapping ?
                        mapRowRange(rowData, rowsToMap) :
                        rowData;
                });
        }

        return self.getLastRow(tg).then(function (actualLastRow) {
            if (actualLastRow == 0) {
                return [];
            } else {
                var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
                c.scrollTo(rows.first());
                c.scrollTo(rows.last());

                if (desiredFirstRow && (desiredFirstRow < 1 || !Number.isInteger(desiredFirstRow) || desiredFirstRow > actualLastRow || desiredFirstRow > desiredLastRow)) {
                    console.log('Invalid desired first row passed; starting from row 1 instead.');
                    desiredFirstRow = 1;
                }
                if (desiredLastRow && (desiredLastRow > actualLastRow || !Number.isInteger(desiredLastRow) || desiredLastRow < desiredFirstRow)) {
                    console.log('Invalid desired last row passed; mapping until end of table instead.');
                    desiredLastRow = actualLastRow;
                }

                if (desiredFirstRow && desiredLastRow) {
                    console.log('Attempting to map ' + ((desiredLastRow - desiredFirstRow) + 1) + ' rows.');
                    return mapRowRange(rowData, self.populateRowsToMap(desiredFirstRow, desiredLastRow));
                } else if (desiredLastRow) {
                    console.log('Attempting to map ' + desiredLastRow + ' rows.');
                    return mapRowRange(rowData, self.populateRowsToMap(1, desiredLastRow));
                } else if (desiredFirstRow) {
                    console.log('Attempting to map ' + ((actualLastRow - desiredFirstRow) + 1) + ' rows.');
                    return mapRowRange(rowData, self.populateRowsToMap(desiredFirstRow, actualLastRow));
                } else {
                    console.log('Attempting to map ' + actualLastRow + ' rows.');
                    return mapRowRange(rowData, self.populateRowsToMap(1, actualLastRow));
                }
            }
        });
    };


    self.scrollToTop = function (tg) {
        //The below element is a hidden div above the grid and behind everything else.
        c.scrollTo(tg.$('div.dx-datagrid-rowsview').element(by.xpath('//tr[contains(@class, \'dx-virtual-row\')][1]')));
    };

    self.getLastRow = function (tg) {
        return tg.$('div.dx-gridbase-container').getAttribute('aria-rowcount').then(function (rowCount) {
            return parseInt(rowCount);
        });
    };

    //Old, dynamic method to find last row (scrolls through table until it can't anymore):
    // self.getLastRow = function (tg, lastRow) {
    //     tg = tg;
    //         lastRow = lastRow || 0;

    //         return new Promise(function (resolve) {
    //             var keepLooking = false;
    //             var tempRows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');

    //             self.findLastRow(tempRows).then(function (lastIndex) {
    //                 c.scrollTo(tempRows.last());
    //                 if (lastIndex > lastRow) {
    //                     lastRow = lastIndex;
    //                     console.log('New lastRow: ', lastRow);
    //                     keepLooking = true;
    //                 } else {
    //                     console.log('Done finding last row');
    //                     // c.scrollTo(tempRows.first());
    //                     // goToFirstRow().then(function() {
    //                     keepLooking = false;
    //                     // });
    //                 }

    //             }).then(function () {
    //                 resolve(keepLooking);
    //             });
    //         }).then(function (keepLooking) {
    //             return keepLooking ?
    //                 self.getLastRow(tg, lastRow) :
    //                 lastRow;
    //         });
    // };

    self.populateRowsToMap = function (firstRow, lastRow) {
        var rowsToMap = [];
        for (var i = parseInt(firstRow); i <= parseInt(lastRow); i++) {
            rowsToMap.push(i);
        }
        return rowsToMap;
    };

    self.mapColumns = function (tg, desiredColumns) {
        var headers = self.mapHeaders(tg);
        var rowData = [];

        function tempFunc(rowData, rowsToMap) {
            rowData = rowData;
            rowsToMap = rowsToMap;

            firstRow = Math.min.apply(Math, rowsToMap);
            lastRow = Math.max.apply(Math, rowsToMap);

            return new Promise(function (resolve) {
                    var continueMapping;
                    var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');

                    // c.scrollTo(rows.get(0));

                    self.getVisibleRowIndexes(rows).then(function (visibleRows) {
                        if (rowsToMap.length < 1) {
                            console.log('No rows left to map.');
                            continueMapping = false;
                        } else {
                            continueMapping = true;

                            var lowestVisible = Math.min.apply(Math, visibleRows);
                            var highestVisible = Math.max.apply(Math, visibleRows);
                            var lowestToMap = Math.min.apply(Math, rowsToMap);
                            var highestToMap = Math.max.apply(Math, rowsToMap);

                            console.log('Rows on screen: ' + lowestVisible + '-' + highestVisible);

                            if (visibleRows.includes(lowestToMap) || visibleRows.includes(highestToMap)) {
                                //Map desired rows
                                console.log('Still need to map rows: ' + lowestToMap + '-' + highestToMap);

                                //Map any rows that are on screen and also in the rowsToMap array:

                                rows.filter(function (elem) {
                                    return elem.getAttribute('aria-rowindex').then(function (rowIndex) {
                                        return rowsToMap.includes(parseInt(rowIndex));
                                    });
                                }).map(function (tr) {
                                    var row = {};
                                    desiredColumns.forEach(function (header) {
                                        //headerIndex must be increased by 1 here because xpath node indexes start at 1, not 0
                                        //using getAttribute('innerText') instead of getText() because the latter can't grab text for elements that are off screen (some tables are really big)
                                        row[header] = tr.$('td[aria-colindex="' + headers[header] + '"]').getAttribute('innerText');
                                    });
                                    return row;
                                }).then(function (newRows) {
                                    rowData = rowData.concat(newRows);
                                    //Remove any rows that were just mapped from the "rowsToMap" array:
                                    rowsToMap = rowsToMap.filter(function (el) {
                                        return !visibleRows.includes(el);
                                    });
                                });

                            } else if (highestVisible < lowestToMap) {
                                //Scroll down
                                console.log('Scrolling down to get more rows');
                                c.scrollTo(rows.get(visibleRows.length - 1));
                            } else if (lowestVisible > lowestToMap) {
                                //Scroll to top of table
                                console.log('Scrolling to top of table');
                                self.scrollToTop(tg);
                            }
                        }
                    }).then(function () {
                        console.log('Mapped ' + rowData.length + ' rows so far');
                        resolve(continueMapping);
                    });
                })
                .then(function (continueMapping) {
                    return continueMapping ?
                        tempFunc(rowData, rowsToMap) :
                        rowData;
                });
        }

        return self.getLastRow(tg).then(function (lastRow) {
            if (lastRow == 0) {
                return [];
            } else {
                c.scrollTo(tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row').first());
                console.log('Attempting to map columns ' + desiredColumns);
                return tempFunc(rowData, self.populateRowsToMap(1, lastRow));
            }
        });
    };

    //Currently an unused method, but it works fine:
    self.getColumnIndex = function (tg, columnName) {
        return tg.$('tr.dx-header-row').element(by.cssContainingText('td', columnName)).getAttribute('aria-colindex').then(function (colIndex) {
            // console.log('Column',columnName,'is at index',colIndex);
            return parseInt(colIndex);
        });
    };

    self.old_sumColumn = function (gridElem, columnName, expectedTotal) {
        var sum = 0;
        var tg = gridElem;
        var headers = tg.$('tr.dx-header-row').$$('td');
        // var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
        var actualHeaders = [];
        var desiredColumnIndex = 0;

        // headers.each(function(header) {
        //     c.scrollTo(header);
        //     header.getText().then(function(text) {
        //         actualHeaders.push(text);
        //     });
        // })
        // .then(function() {
        //     desiredColumnIndex = actualHeaders.indexOf(columnName);
        //     rows.each(function(row) {
        //         c.scrollTo(row);
        //         var cells = row.$$('td');
        //         cells.each(function(cell, y) {
        //             c.scrollTo(cell);
        //             if(y == desiredColumnIndex) {
        //                 cell.getText().then(function(text) {
        //                     sum += parseInt(text);
        //                 })
        //             }
        //         });
        //     });
        // })
        // .then(function() {
        //     console.log('Sum: ' + sum);
        //     since('Sum of ' + columnName + ': #{message}').expect(expectedTotal).toEqual(sum.toString());
        // });

        //Still counting zero in columns that I know have values for some reason.
        headers.each(function (header) {
                header.getAttribute('innerText').then(function (text) {
                    actualHeaders.push(text);
                    console.log('Added header: "' + text + '"');
                });
            })
            .then(function () {
                desiredColumnIndex = actualHeaders.indexOf(columnName);
            })
            .then(function () {
                var rowCount = 0;
                var doneCounting = false;
                while (doneCounting == false) {
                    var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
                    rows.last().getAttribute('aria-rowindex').then(function (index) {

                    })
                    rows.each(function (row) {
                        c.scrollTo(row);
                        if (rows.length == rowCount) {
                            doneCounting = true;
                        } else {
                            rowCount = rows.length;
                        }
                    })
                }
            }).
        then(function () {
            var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
            rows.each(function (row) {
                var cell = row.element(by.xpath('td[' + (desiredColumnIndex + 1) + ']'));
                cell.getAttribute('innerText').then(function (text) {
                    console.log('text: ', text);
                    sum += parseInt(text);
                });
            });
        }).then(function () {
            console.log('Sum: ' + sum);
            since('Sum of ' + columnName + ': #{message}').expect(expectedTotal).toEqual(sum.toString());
        });
    };

    self.selectRow = function (gridElem, rowData) {
        var tg = gridElem;
        //Not all of our grids are inside a 'tipgrid' element, but they so far they do all seem to follow the below header/body structure:
        var headers = tg.$('tr.dx-header-row').$$('td');
        var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
        var actualHeaders = [];

        headers.each(function (header) {
            header.getAttribute('innerText').then(function (text) {
                actualHeaders.push(text);
            });
        }).then(function () {
            var actualRows = rows.map(function (tr) {
                var row = {};
                actualHeaders.forEach(function (header, headerIndex) {
                    //headerIndex must be increased by 1 here because xpath node indexes start at 1, not 0
                    //using getAttribute('innerText') instead of getText() because the latter can't grab text for elements that are off screen (some tables are really big)
                    row[header] = tr.element(by.xpath('td[' + (headerIndex + 1) + ']')).getAttribute('innerText');
                });
                return row;
            });
            return actualRows;
        }).then(function (actualRows) {
            if (Object.keys(rowData) == actualHeaders) {
                actualRows[rowData].click();
            } else {
                //need to code partial row select...
            }
        });
    };

    self.getGrid = function (gridElem) {
        //This function does NOT work. I can't understand why.
        var tg = gridElem;
        //Not all of our grids are inside a 'tipgrid' element, but they so far they do all seem to follow the below header/body structure:
        var headers = tg.$('tr.dx-header-row').$$('td');
        var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
        var actualHeaders = [];
        var gridObj = headers.each(function (header) {
                header.getAttribute('innerText').then(function (text) {
                    actualHeaders.push(text);
                });
            })
            .then(function () {
                var actualRows = rows.map(function (tr) {
                    var row = {};
                    actualHeaders.forEach(function (header, headerIndex) {
                        //headerIndex must be increased by 1 here because xpath node indexes start at 1, not 0
                        //using getAttribute('innerText') instead of getText() because the latter can't grab text for elements that are off screen (some tables are really big)
                        row[header] = tr.element(by.xpath('td[' + (headerIndex + 1) + ']')).getAttribute('innerText');
                    });
                    return row;
                });
                return actualRows;
            });

        return gridObj;

        // var cells = rows.all(by.tagName('td'));
        // var testObj = cells.map(function (elm) {
        //     elm.getText().then(function(text) {
        //         console.log('text: ',text);
        //         return text;
        //     });
        // });
        // // browser.wait(expect(toReturn).not.toEqual('not set'), 25000);
        // return;

    };

    self.validateTable = function (gridId, expectedData, name) {
        //This function contains expect statements, which is normally a big no-no in Page Objects.
        //However, this is a test that will need to be performed on many different pages that should all use the same tipgrid element layout.
        //The alternative to checking the table like I do below would be to read the table into a JSON object, then just use the deep-equals
        //  method to compare the two. However, tipgrid tables are actually two separate tables one above the other.
        //One containing just the row with the headers, and the other table containing just the data.

        //This assumes expectedData is an array of JSON objects like so where each row is NOT named:
        //expectedData = [
        //    {"header1":"cell1","header2":"cell2"},
        //    {"header1":"cell3","header2":"cell4"}
        //]

        //If passing in data pulled as JSON from node-oracledb, you will have to extract the "rows" JSON object from it - that will be expectedData.
        var gridName = 'namelessTable'

        if (name) {
            gridName = name;
        }

        var tg = gridId;
        var headers = tg.$('tr.dx-header-row').$$('td');
        var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');

        if (expectedData == 'No data') {
            //TODO Doesn't seem to work right? Or did I fix this?
            since('Table ' + gridName + ' is expected to be empty, but is not.').expect(tg.$('span.dx-datagrid-nodata.dx-hidden').isPresent()).toBe(false);
            // console.log("Grid " + gridName + " is empty.");
            return;
        } else {
            //BELOW CODE WORKS PERFECTLY; DO NOT TOUCH!

            //Grabs the expected column headers from the expectedData object:
            var expectedHeaders = null;
            //The expectedData JSON object must have the same number of keys in all rows for the next line to be accurate!
            //But since this is a table, if you have a different number of columns per row, then you're doing it wrong.
            expectedHeaders = Object.keys(expectedData[0]);
            //console.log(expectedHeaders);

            //Makes sure the table has the same number of headers as the expected data:
            since('Expected #{expected} headers in table ' + gridName + ', but there are #{actual} headers.').expect(headers.count()).toBe(expectedHeaders.length);

            //This may look weird, but the below will make sure that all expected headers exist, regardless of the order they appear in on screen.
            //Then, I add the headers in the order they actually appear in on screen to the actualHeaders array for use later.
            var actualHeaders = [];
            headers.each(function (header /*, index*/ ) {
                //Added scrollTo because some tables were big enough to be off screen and cause undefined errors
                c.scrollTo(header);
                header.getText().then(function (text) {
                    since('Column header \'#{actual}\' does not exist in expected data set for table ' + gridName + '.').expect(expectedHeaders.includes(text)).toBe(true);
                    actualHeaders.push(text);
                });
                //This was how I checked it before, just assuming the order of the columns on screen would match the expected data,
                //but it won't work if the user has rearranged the order of the columns, where the current uncommented code will.
                //expect(header.getText()).toEqual(expectedHeaders[index]);
            });

            //Check to make sure that the number of rows in the table matches the number of rows in the expected data before continuing:
            since('Expected #{expected} rows in table ' + gridName + ', but there are #{actual} rows.').expect(rows.count()).toBe(expectedData.length);

            //START TEST CODE
            //Need to make this read in each row to a JSON object, use a compare method to find a matching JSON in the tempExpected object, 
            //then shift() that row off afterwards; that way the order of the rows won't matter.
            // var tempExpected = expectedData;

            // rows.each(function(row, x) {
            //     var tempRow = row;
            //     var cells = row.$$('td');
            //     since('Expected #{expected} cells in row '+(x+1)+' in table '+gridName+', but there are #{actual} cells.').expect(cells.count()).toBe(expectedHeaders.length);
            //     // cells.each(function(cell, y) {
            //     //     c.scrollTo(cell);
            //     //     since('Expected \''+actualHeaders[y]+'\' in row '+(x+1)+' in table '+gridName+' to equal \'#{expected}\', but it equals \'#{actual}\'').expect(cell.getText()).toEqual(temp[x][actualHeaders[y]]);
            //     // });
            //     tempExpected.shift();
            //     console.log("Size of temp JSON array: "+tempExpected.length);
            // });
            //END TEST CODE

            //Original working code below:
            //Check table contents to see if they match with the expected data:
            //TODO Ensure that this can successfully check regardless of row order as well since it can check any header order...
            rows.each(function (row, x) {
                var cells = row.$$('td');
                since('Expected #{expected} cells in row ' + (x + 1) + ' in table ' + gridName + ', but there are #{actual} cells.').expect(cells.count()).toBe(expectedHeaders.length);
                cells.each(function (cell, y) {
                    //Added scrollTo because some tables were big enough to be off screen and cause undefined errors
                    c.scrollTo(cell);
                    //This checks cell[x,y] to ensure that the value is the expected data, and uses actualHeaders[y] to ensure it's comparing against the desired column/key.
                    //If you base it on expectedHeaders[y] then you run the risk of comparing a cell value to expected data
                    //  for a different column/key if they are not in the same order as your expected JSON object.
                    since('Expected \'' + actualHeaders[y] + '\' in row ' + (x + 1) + ' in table ' + gridName + ' to equal \'#{expected}\', but it equals \'#{actual}\'').expect(cell.getText()).toEqual(expectedData[x][actualHeaders[y]]);
                    //I was worried that the above line wouldn't necessarily compare every piece of data, but it will because the test will fail 
                    //if there are a different number of rows or headers between the table on screen and the expectedData passed in.
                });
            });
        }

    };
    /* 
        self.findInTable = function(gridId,expectedData) {
            var tg = $('tipgrid[gridcontainer="'+gridId+'"]');
            var headers = tg.$('tr.dx-header-row').$$('td');
            var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');

            var actualHeaders = [];
            //Change options below to 'function(header, index)' if you want to use the index of the item
            headers.each(function(header) {
                header.getText().then(function(text) {
                    actualHeaders.push(text);
                });
            });

            var foundElems = [];

            //The reason I don't just use the normal Protractor .map function is because the headers are actually in a separate table,
            //so I have to crawl through them this way matching the header from the table in an x,y position via its text to the expected JSON key
            rows.each(function(row, x) {
                var cells = row.$$('td');
                cells.each(function(cell, y) {
                    cell.getText().then(function(text) {
                        var key = actualHeaders[y];
                        for(i=0; i<expectedData.length; i++) {
                            if(expectedData[i].hasOwnProperty(key) && expectedData[i][key] == text) {
                                //Still need to work on the below; can't get foundElems to actually contain any element finders....
                                //Doing dumb, simpler method for now and just returning first match.
                                // foundElems.push(cells.get(y));
                                console.log("found matching cell containing: ",text);   
                                return cell;
                            }
                        }
                    });
                });
            });

            console.log("foundElems length: ",foundElems.length);
            return foundElems;
        };



        self.clickCell = function(gridId,cellToClick) {
            var tg = $('tipgrid[gridcontainer="'+gridId+'"]');
            var headers = tg.$('tr.dx-header-row').$$('td');
            var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');

            var actualHeaders = [];
            //Change options below to 'function(header, index)' if you want to use the index of the item
            headers.each(function(header) {
                header.getText().then(function(text) {
                    actualHeaders.push(text);
                });
            });

            var foundElems = [];

            //The reason I don't just use the normal Protractor .map function is because the headers are actually in a separate table,
            //so I have to crawl through them this way matching the header from the table in an x,y position via its text to the expected JSON key
            rows.each(function(row, x) {
                var cells = row.$$('td');
                cells.each(function(cell, y) {
                    cell.getText().then(function(text) {
                        var key = actualHeaders[y];
                        if(cellToClick.hasOwnProperty(key) && cellToClick[key] == text) {
                            console.log("found matching cell in the \'" + key + "\' column, containing: ",text);   
                            //For some reason this selects the cell but doesn't actually click it like a user and trigger the event that loads the next tab:
                            // cell.click();
                            // row.click();
                            // cell.sendKeys(protractor.Key.SPACE);
                            // browser.actions().sendKeys(protractor.Key.TAB).sendKeys(protractor.Key.SPACE).perform();
                            browser.actions().mouseMove(cell).mouseDown().mouseUp().perform();
                            cell.getAttribute('aria-selected').then(function(text) {
                                console.log('Cell\'s aria-selected: ', text);
                            });
                            cell.getAttribute('class').then(function(text) {
                                console.log('Cell\'s class: ', text);
                            });
                            cell.getAttribute('tabindex').then(function(text) {
                                console.log('Cell\'s tabindex: ', text);
                            });
                            row.getAttribute('aria-selected').then(function(text) {
                                console.log('Row\'s aria-selected: ', text);
                            });
                            row.getAttribute('class').then(function(text) {
                                console.log('Row\'s class: ', text);
                            });
                            row.getAttribute('aria-rowindex').then(function(text) {
                                console.log('Row\'s aria-rowindex: ', text);
                            });
                            return;
                        }
                    });
                });
            });
        };


        //Need to work on this, but I can skip it for now...currently getting "Cannot set property '0' of undefined"
        self.buildJson = function(gridId) {
            var tableJson = [{"test":"empty"}];
            var tempJson = new Object();
            var tg = $('tipgrid[gridcontainer="'+gridId+'"]');
            var headers = tg.$('tr.dx-header-row').$$('td');
            var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');

            var keyList = [];
            headers.each(function(header,x) {
                header.getText().then(function(text) {
                    keyList.push(text);
                    console.log("Key added: ",keyList[x]);
                });
            });

            // rows.count().then(function(num) {
                // console.log('num: ', num);
                // var rowArray = new Array(num);
                console.log('tableJson: ', tableJson);
        
                rows.each(function(row,x) {
                    var cells = row.$$('td');
                    cells.each(function(cell,y) {
                        cell.getText().then(function(text) {
                            //tempJson[x][keyList[y]] = text;
                            //tableJson.push(tempJson);
                            //tableJson[x] = tempJson;
                            
                            //This line works:
                            tempJson.keyList[y] = text;
                        });
                        //console.log("tempJson: ",JSON.stringify(tempJson));
                        //tableJson.push(tempJson);
                        
                        //Can't get this line to work at all:
                        tableJson[x] = tempJson;
                    });
                });

                console.log("Json from table: ",JSON.stringify(tableJson));
                return tableJson;
            // });
        }; 
    */
};
module.exports = new TipGrid();
