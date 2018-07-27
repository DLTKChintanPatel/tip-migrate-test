var c = requireHelper('CommonTools');
var since = require('jasmine2-custom-message');

var TipGrid = function () {
    var self = this;

    /*
        It seems that the only way to determine whether a row is editable is if it contains a editLinks element: $('td.dx-command-edit')
        There does not seem to be any attribute on the table, rows, headers, cells or surrounding divs that indicates whether the grid is editable or not.
    */

    self.addRow = function(tg, rowData, confirm) {
        //WIP
        self.addRowButton = tg.$('div.dx-datagrid-addrow-button');
        self.exportButton = tg.$('div.dx-datagrid-export-button');
        self.columnChooserButton = tg.$('div.dx-datagrid-column-chooser-button');
        self.editRow = tg.$('tr.dx-edit-row');
        //editRow or newRow; not sure which is the better way to identify; I'm assuming row-inserted for new, since edit-row could be editing an existing row:
        self.newRow = tg.$('tr.dx-row-inserted');
            self.editableCells = tg.$$('td.dx-editor-cell');
            //Need to map aria-colindex of headers, then match up with editableCells so user can give JSON as input to enter rows?
                // div.dx-texteditor
                //  Actual 'input' field inside the editable cell:
                //     input.dx-texteditor-input
                // For existing cell being edited, you can check attribute 'aria-valuenow' for the existing value
            //The editRowLink and deleteRowLink will be present on regular rows, not self.newRow OR self.editRow
            self.editLinks = self.newRow.$('td.dx-command-edit');
                self.saveRowLink = self.editLinks.$('a.dx-link-save');
                self.cancelRowLink = self.editLinks.$('a.dx-link-cancel');
                //These two links could be on any row that is editable, but will not necessarily be a .dx-edit-row!
                self.editRowLink = self.editLinks.$('a.dx-link-edit');
                self.deleteRowLink = self.editLinks.$('a.dx-link-delete');

        //Functioning:
        self.addRowButton.click();
        self.editableCells.each(function(cell, index) {
            cell.$('input.dx-texteditor-input').click().clear().sendKeys(rowData[index]);
        });
        //This seems better than copy/pasting this method as "addRowCancel" or "addRowConfirm" with the only difference being the last line
        if(confirm && confirm == true) { self.saveRowLink.click(); }
        else { self.cancelRowLink.click(); }
    };

    self.deleteRow = function(tg, row, confirm) {
        //WIP
        var deleteModal = $('div.dx-overlay-content');
        var deleteConfirmButton = deleteModal.$('div.dx-button[aria-label="Yes"]');
        var deleteCancelButton = deleteModal.$('div.dx-button[aria-label="No"]');

        var rowToDelete = $();
        var editLinks = rowToDelete.$('td.dx-command-edit');
        var deleteRowLink = editLinks.$('a.dx-link-delete');

        //Either pass row index/aria-row-index, which is simpler to code
        //Or pass row data, which means I have to code finding a matching row, then click that delete link
        deleteRowLink.click();

        //After clicking the deleteRowLink:
        if(confirm && confirm == true) { deleteConfirmButton.click(); }
        else { deleteCancelButton.click(); }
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
        //thus causing the loop to continue even though the code inside the promise hasn't finished resolving.
        //This method forces the code to complete before moving on to the next iteration of the "loop".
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

    self.scrollToTop = function (tg) {
        //The below element is a hidden div above the grid and behind everything else.
        //I wish there was a better way to scroll up, but I haven't found one.
        c.scrollTo(tg.$('div.dx-datagrid-rowsview').element(by.xpath('//tr[contains(@class, \'dx-virtual-row\')][1]')));
    };

    self.getLastRow = function (tg) {
        return tg.$('div.dx-gridbase-container').getAttribute('aria-rowcount').then(function (rowCount) {
            return parseInt(rowCount);
        });
    };

    //Old, dynamic method to find last row (scrolls through table until it can't anymore).
    //This is slow and pointless, but works. I'm only leaving it here in case anyone has any
    //reason to believe the 'aria-rowcount' for a grid is wrong, or if they want to validate that it is correct.
    // self.countRows = function (tg, lastRow) {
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
                        tempFunc(rowData, rowsToMap) :
                        rowData;
                });
        }

        return self.getLastRow(tg).then(function (lastRow) {
            if (lastRow == 0) {
                return [];
            } else {
                c.scrollTo(tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row').first());
                // console.log('Attempting to map columns ' + desiredColumns);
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
};
module.exports = new TipGrid();
