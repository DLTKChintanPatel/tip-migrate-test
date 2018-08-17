var c = requireHelper('CommonTools');
module.exports = TipGrid;

function TipGrid(grid) {
    'use strict'
    // var self = this;
    this.tg = grid;
    this.headers = this.tg.$('tr.dx-header-row').$$('td');
    this.headerMappings = this.mapHeaders();
    //I'm intentionally NOT mapping the grid on object instantiation because it can be a lengthy process depending on size 
    //and the test may instantiate the object before Protractor is even on a page with the desired grid.
    this.gridData = [];

    this.noData = this.tg.$('span.dx-datagrid-nodata');
    //Edit elements:
    this.addRowButton = this.tg.$('div.dx-datagrid-addrow-button');
    this.exportButton = this.tg.$('div.dx-datagrid-export-button');
    this.columnChooserButton = this.tg.$('div.dx-datagrid-column-chooser-button');
    this.editRow = this.tg.$('tr.dx-edit-row');
    //editRow or newRow; not sure which is the better way to identify; I'm assuming row-inserted for new, since edit-row could be editing an existing row:
    this.newRow = this.tg.$('tr.dx-row-inserted');
    this.editableCells = this.tg.$$('td.dx-editor-cell');
    //Need to map aria-colindex of headers, then match up with editableCells so user can give JSON as input to enter rows?
    // div.dx-texteditor
    //  Actual 'input' field inside the editable cell:
    //     input.dx-texteditor-input
    // For existing cell being edited, you can check attribute 'aria-valuenow' for the existing value
    //The editRowLink and deleteRowLink will be present on regular rows, not this.newRow OR this.editRow
    this.newRowLinks = this.newRow.$('td.dx-command-edit');
    this.saveRowLink = this.newRowLinks.$('a.dx-link-save');
    this.cancelRowLink = this.newRowLinks.$('a.dx-link-cancel');
    this.editRowLinks = $('td.dx-command-edit');
    //These two links could be on any row that is editable, but will not necessarily be a .dx-edit-row!
    this.editRowLink = this.editRowLinks.$('a.dx-link-edit');
    this.deleteRowLink = this.editRowLinks.$('a.dx-link-delete');

    this.deleteModal = $('div.dx-overlay-content');
    this.deleteConfirmButton = this.deleteModal.$('div.dx-button[aria-label="Yes"]');
    this.deleteCancelButton = this.deleteModal.$('div.dx-button[aria-label="No"]');
}

/*
    It seems that the only way to determine whether a row is editable is if it contains an editLinks element: $('td.dx-command-edit')
    There does not seem to be any attribute on the table, rows, headers, cells or surrounding divs that indicates whether the grid is editable or not.
*/

TipGrid.prototype.isEmpty = function () {
    var self = this;
    return self.noData.getAttribute('class').then(function (classes) {
        // console.log('classes: ', classes);
        return classes.includes('dx-hidden') === false;
    });
};

/* The methods below are all added to the TipGrid.prototype so that they will not be re-created and held in memory again for each new TipGrid object that's created. */

TipGrid.prototype.selectRow = function (desiredRow) {
    var self = this;
    return browser.wait(self.findXpath(desiredRow).then(function(xpathStr) {        
        var elemToClick = self.tg.element(by.xpath(xpathStr));
        return self.scrollToGridElem(elemToClick).then(function() {
            return elemToClick.click();
        });
    }));
}

TipGrid.prototype.findXpath = function (desiredRow) {
    /*
        desiredRow must be in the same format as the rows in a grid like:
        desiredRow = {
            "Supplier": "1013",
            "Site Code": "SANTA CLARA-ERS",
            "PO Number": "100"
        }

        *NOTE: The column names you supply must match what's on screen or this simply will not work.
        Then this function will build an xpath searching for a TR element containing TD elements that match all of the desiredRows elements.
    */
    var self = this;
    var end = "]";
    var separator = "][";
    var xpathStr = ".//tr[";
    var count = 0;
    var continueMapping = true;
    var keys = Object.keys(desiredRow);

    function buildXpathString(xpathStr) {
        xpathStr = xpathStr;
        return new Promise(function (resolve) {
                self.getColumnIndex(keys[count]).then(function (colIndex) {
                    //No solution to escape quotes if desired string contains both double and single quotes at the moment.
                    xpathStr = desiredRow[keys[count]].includes("'")
                        ? xpathStr + ".//td[@aria-colindex=\"" + colIndex + "\" and text()=\"" + desiredRow[keys[count]] + "\"]"
                        : xpathStr + './/td[@aria-colindex=\'' + colIndex + '\' and text()=\'' + desiredRow[keys[count]] + '\']';
                    count++;
                }).then(function () {
                    xpathStr += count === keys.length ? end : separator;
                    continueMapping = count === keys.length ? false : true;
                        if(continueMapping === false) { console.log('xpathStr: ', xpathStr); }
                        resolve(continueMapping);
                });
            })
            .then(function (continueMapping) {
                return continueMapping ?
                    buildXpathString(xpathStr) :
                    xpathStr;
            });
    }
    return buildXpathString(xpathStr);

    //Old way that is very inaccurate; currently leaving here as a reminder:
    // self.tg.element(by.xpath('//tr//td[contains(text(), "' + desiredRow[Object.keys(desiredRow)[0]] + '")]')).click();
};

TipGrid.prototype.addRows = function (newRows, confirm) {
    var self = this;
    //Functioning:
    newRows.forEach(function (newRow) {
        self.addRowButton.click();
        self.editableCells.each(function (cell) {
            cell.getAttribute('aria-colindex').then(function (indexStr) {
                var index = parseInt(indexStr);
                Object.keys(newRow).forEach(function (key) {
                    if (self.headerMappings[key] == index) {
                        cell.$('input.dx-texteditor-input').click().clear().sendKeys(newRow[key]);
                    }
                });
            });
        });
        //This seems better than copy/pasting this method as "addRowCancel" or "addRowConfirm" with the only difference being the last line
        (confirm && confirm === true) ? self.saveRowLink.click(): self.cancelRowLink.click();
    });
};

// this.deleteRow = function(row, confirm) {
//     //WIP
//     var rowToDelete = $();
//     var editLinks = rowToDelete.$('td.dx-command-edit');
//     var deleteRowLink = editLinks.$('a.dx-link-delete');
//     //Either pass row index/aria-row-index, which is simpler to code
//     //Or pass row data, which means I have to code finding a matching row, then click that delete link
//     deleteRowLink.click();

//     //After clicking the deleteRowLink:
//     if(confirm && confirm == true) { deleteConfirmButton.click(); }
//     else { deleteCancelButton.click(); }
// };

TipGrid.prototype.old_mapHeaders = function () {
    var self = this;
    var actualHeaders = [];
    self.headers.each(function (header) {
        header.getAttribute('innerText').then(function (text) {
            actualHeaders.push(text);
        });
    });
    return actualHeaders;
};

TipGrid.prototype.mapHeaders = function () {
    var self = this;
    var actualHeaders = {};
    self.headers.each(function (header) {
        header.getAttribute('innerText').then(function (text) {
            header.getAttribute('aria-colindex').then(function (colIndex) {
                actualHeaders[text] = parseInt(colIndex);
                // console.log('"'+text+'":',actualHeaders[text]);
            });
        });
    });
    return actualHeaders;
};

TipGrid.prototype.OLD_mapRows = function (rows, headers) {
    //Due to the virtual scrolling issue, do NOT call this method from a test case.
    //Use the more complex this.mapGrid method below to ensure you grab the entire table and not just what is presently visible on screen.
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

TipGrid.prototype.mapRows = function (rows, headers) {
    //Due to the virtual scrolling issue, do NOT call this method from a test case.
    //Use the more complex this.mapGrid method below to ensure you grab the entire table and not just what is presently visible on screen.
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

TipGrid.prototype.getLastVisibleRow = function (rows) {
    //Not sure if this works right or not
    return rows.count().then(function (num) {
        return parseInt(num);
    });
};

TipGrid.prototype.getRowIndex = function (row) {
    //This method works perfectly
    return row.getAttribute('aria-rowindex').then(function (index) {
        return parseInt(index);
    });
};

TipGrid.prototype.getVisibleRowIndexes = function (rows) {
    var self = this;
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

TipGrid.prototype.populateGrid = function () {
    var self = this;
    self.mapGrid().then(function (data) {
        self.gridData = data;
    });
};

TipGrid.prototype.mapGrid = function (desiredFirstRow, desiredLastRow) {
    var self = this;
    //This method reads a grid from the user provided firstRow to lastRow, then returns the resulting JSON object.
    //If no first row is supplied, it assumes it is 1
    //If no last row is supplied, it will get the last row from the table's aria-row-count
    //If neither first nor last row are supplied, it will do both of the above, therefore mapping the entire grid.

    // var rows = this.tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
    var headers = self.mapHeaders();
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
                var rows = self.tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');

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
                                    //using getAttribute('innerText') instead of getText() because the latter can't grab text for elements that are off screen (some tables are really big)
                                    // row[header] = tr.$('td[aria-colindex="' + headers[header] + '"]').getAttribute('innerText');
                                    tr.$('td[aria-colindex="' + headers[header] + '"]').getAttribute('innerText').then(function(text) {
                                        //Added trim() function to fix comparing empty cells to expected data. Previously they contained 
                                        //a space and some other hidden character, making ' ' not equal to ' ' in tests.
                                        row[header] = text.trim();
                                    });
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
                            self.scrollToTop();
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

    return self.getLastRow().then(function (actualLastRow) {
        if (actualLastRow == 0) {
            return [];
        } else {
            var rows = self.tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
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

TipGrid.prototype.scrollToTop = function () {
    var self = this;
    //The below element is a hidden div above the grid and behind everything else that only exists for tables that have virtual scrolling enabled.
    var virtualTopRow = self.tg.$('div.dx-datagrid-rowsview').element(by.xpath('//tr[contains(@class, \'dx-virtual-row\')][1]'));
    var virtualScroll = false;
    virtualTopRow.isPresent().then(function(present) {
        virtualScroll = present === true ? true : false;
    });
    var continueScrolling = true;

    function scrollUp() {
        var rows = self.tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
        return new Promise(function (resolve) {
                self.getVisibleRowIndexes(rows).then(function (visibleRows) {
                    continueScrolling = visibleRows.includes(1) ? false : true;
                    if(continueScrolling === true) {
                        virtualScroll === true ? c.scrollTo(virtualTopRow) : c.scrollTo(rows.first());
                    }
                }).then(function () {
                    resolve(continueScrolling);
                });
            })
            .then(function (continueScrolling) {
                return continueScrolling ?
                    scrollUp() :
                    true;
            });
    }
    return scrollUp();    
};

TipGrid.prototype.getLastRow = function () {
    var self = this;
    return self.tg.$('div.dx-gridbase-container').getAttribute('aria-rowcount').then(function (rowCount) {
        // console.log('rowCount: ', rowCount);
        return parseInt(rowCount);
    });
};

//Old, dynamic method to find last row (scrolls through table until it can't anymore).
//This is slow and pointless, but works. I'm only leaving it here in case anyone has any
//reason to believe the 'aria-rowcount' for a grid is wrong, or if they want to validate that it is correct.
// this.countRows = function (this.tg, lastRow) {
//     this.tg = this.tg;
//         lastRow = lastRow || 0;

//         return new Promise(function (resolve) {
//             var keepLooking = false;
//             var tempRows = this.tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');

//             this.findLastRow(tempRows).then(function (lastIndex) {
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
//                 this.getLastRow(this.tg, lastRow) :
//                 lastRow;
//         });
// };

TipGrid.prototype.populateRowsToMap = function (firstRow, lastRow) {
    var rowsToMap = [];
    for (var i = parseInt(firstRow); i <= parseInt(lastRow); i++) {
        rowsToMap.push(i);
    }
    return rowsToMap;
};

TipGrid.prototype.mapColumns = function (desiredColumns) {
    var self = this;
    var headers = self.mapHeaders();
    var rowData = [];

    function tempFunc(rowData, rowsToMap) {
        rowData = rowData;
        rowsToMap = rowsToMap;

        firstRow = Math.min.apply(Math, rowsToMap);
        lastRow = Math.max.apply(Math, rowsToMap);

        return new Promise(function (resolve) {
                var continueMapping;
                var rows = self.tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');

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
                                    tr.$('td[aria-colindex="' + headers[header] + '"]').getAttribute('innerText').then(function(text) {
                                        row[header] = text.trim();
                                    });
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
                            self.scrollToTop();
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

    return self.getLastRow().then(function (lastRow) {
        if (lastRow == 0) {
            return [];
        } else {
            c.scrollTo(self.tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row').first());
            // console.log('Attempting to map columns ' + desiredColumns);
            return tempFunc(rowData, self.populateRowsToMap(1, lastRow));
        }
    });
};

//Currently an unused method, but it works fine:
TipGrid.prototype.getColumnIndex = function (columnName) {
    var self = this;
    // The below line caused similar column names to be missed. If you asked for "Supplier" but there was also a column names "Supplier Name", 
    // you would get multiple results and it would pick the first one automatically.
    // return self.tg.$('tr.dx-header-row').element(by.cssContainingText('td', columnName)).getAttribute('aria-colindex').then(function (colIndex) {

    // This solution ensures that you are getting a column header that exactly matches the name you give it. I tried using //td[@title="name"] but
    // not all headers start with the title attribute. They seem to only gain it after you click on them.
    return self.tg.$('tr.dx-header-row').element(by.xpath('.//td[.//div[text()="' + columnName + '"]]')).getAttribute('aria-colindex').then(function (colIndex) {
        // console.log('Column',columnName,'is at index',colIndex);
        return parseInt(colIndex);
    });
};

//Finally got this to work without any issues (so far); DON'T TOUCH IT!!!!
TipGrid.prototype.scrollToGridElem = function(elem) {
    var self = this;
    var rows = self.tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
    c.scrollTo(rows.last());
    self.scrollToTop();
    var continueScrolling = true;
    self.getLastRow().then(function(last) {
        self.lastRow = last;
    });

    function scroll(elem) {
        elem = elem;
        var rows = self.tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
        return new Promise(function (resolve) {
                self.getVisibleRowIndexes(rows).then(function (visibleRows) {
                    elem.isPresent().then(function(present) {
                        if(present === true) {
                            c.scrollTo(elem);
                            continueScrolling = false;
                            console.log("Desired element found in grid. Done scrolling.");
                        } else if (present === false && visibleRows.includes(self.lastRow)) {
                            continueScrolling = false;
                            console.error("Desired element not found when scrolling through the grid.");
                        } else {
                            continueScrolling = true;
                            c.scrollTo(rows.get(visibleRows.length - 1));
                        }
                    });
                }).then(function () {
                    resolve(continueScrolling);
                });
            })
            .then(function (continueScrolling) {
                return continueScrolling ?
                    scroll(elem) :
                    true;
                });
    }
    return scroll(elem);
};