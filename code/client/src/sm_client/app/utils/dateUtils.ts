import moment from "moment";

/** Convert string date into javascript object */
export function frmtDateToDate(strDate, ignoreSeconds?: boolean) {
    if (strDate) {
        let date = getNewDate(strDate);
        if (ignoreSeconds) {
            date.setSeconds(0);
        }
        return date;
    } else {
        return null;
    }
}

/** Convert string date into javascript object without time*/
export function frmtDateToDateWithoutTime(strDate) {
    if (strDate) {
        let date = getNewDate(strDate);
        date.setHours(0, 0, 0, 0);
        return date;
    } else {
        return null;
    }
}

/** Convert date object into mm/dd/yyyy format */
export function dateToFrmtDate(dateObj) {
    if (dateObj) {
        let date = getNewDate(dateObj);
        return moment(date).format("MM/DD/YYYY")
    } else {
        return null;
    }
}

//Convert date object into yyyy-mm-dd
export function dateToFrmtDateYyyyMmDd(dateObj) {
    if (dateObj) {
        let date = getNewDate(dateObj);
        
        return moment(date).format("YYYY-MM-DD")
    } else {
        return null;
    }
}

//Convert date object into detailed date string (mm/dd/yyy hh:mm:ss am/pm)
export function dateToFrmtDateDetailed(dateObj) {
    if (dateObj) {
        let date = getNewDate(dateObj);
        return moment(date).format("MM/DD/YYYY hh:mm:ss a");
    }
    return null;
}

//Convert date object into local date time string (yyyy-mm-dd hh:mm am/pm)
export function dateToFrmtLocalDateTime(dateObj) {
    if (dateObj) {
        let date = getNewDate(dateObj);
        return moment(date).format("YYYY-MM-DDThh:mm");
    }
    return null;
}

/**
 * 
 * @deprecated Use dateToFrmtDateDetailed instead
 */
export function dateToFrmtDateDetailedCorrectHours(dateObj) {
    return dateToFrmtDateDetailed(dateObj);
}

//Convert date object into detailed date string (mm/dd/yyy HH:mm:ss)
export function dateToFrmtDateDetailedWithoutAmPm(dateObj, includeMilliSeconds?: boolean) {
    if (dateObj) {
        let date = getNewDate(dateObj);
        let format = "MM/DD/YYYY HH:mm:ss";
        if(includeMilliSeconds) {
            format += ".SSS"
        }
        return moment(date).format(format);
    }
    return null;
}

export function dateToFrmtDateDetailsWithMilliSeconds(dateObj) {
    return dateToFrmtDateDetailedWithoutAmPm(dateObj, true)
}

//Convert date object/string into detailedDate string for DB saving (MM/dd/yyyy HH:mm:ss.SSS)
/**
 * @deprecated use dateToFrmtDateDetailsWithMilliSeconds or dateToFrmtDateDetailedWithoutAmPm instead
 */
export function frmtDateDetailedToDate(dateObj, ignoreMilliSeconds?: boolean) {
    if (dateObj) {
        return dateToFrmtDateDetailedWithoutAmPm(dateObj, !ignoreMilliSeconds)
    } else {
        return null;
    }
}

export function getNewDate(dateObj) {
    let formattedDate = moment(dateObj).format("MM/DD/YYYY hh:mm:ss.SSS a");
    return new Date(formattedDate);
}

export function compareDateWithoutTime(dateObj1, dateObj2) {
    let dateWithoutTime1 = frmtDateToDateWithoutTime(dateObj1);
    let dateWithoutTime2 = frmtDateToDateWithoutTime(dateObj2);

    if ( dateWithoutTime1 > dateWithoutTime2 ) {
        return 1;
    } else if ( dateWithoutTime1 < dateWithoutTime2 ) {
        return -1;
    } else {
        return 0;
    }
}

export function calculateTimeDifferenceInSeconds(startTime: Date, endTime: Date): number{
    return (endTime.getTime()-startTime.getTime())/1000;
}

/**
 * Validates that a date's year is within a reasonable range.
 * 
 * This function helps prevent hibernate errors caused by 6-digit years or other 
 * invalid date formats that might pass HTML5 date input validation but fail
 * when saved to the database.
 * 
 * @param dateValue The date value to validate (can be a Date object, yyyy-mm-dd string, or mm/dd/yyyy string)
 * @param minYear Optional minimum valid year (defaults to 1900)
 * @param maxYearOffset Optional number of years to add to current year for max (defaults to 100)
 * @returns An object with validation result and error message if invalid
 * 
 * @example
 * // For a Date object:
 * const validation = validateDateYear(myDateObject);
 * if (!validation.isValid) {
 *   showErrorMessage(validation.errorMessage);
 * }
 * 
 * // For a string in yyyy-mm-dd format:
 * const validation = validateDateYear("2024-05-15", 1950, 50);
 * 
 * // For a string in mm/dd/yyyy format:
 * const validation = validateDateYear("05/15/2024");
 */
export function validateDateYear(dateValue, minYear = 1900, maxYearOffset = 100) {
    if (!dateValue) {
        return { isValid: true }; // No date provided, nothing to validate
    }

    let year;
    
    // Handle different types of date inputs
    if (dateValue instanceof Date) {
        // If it's a Date object
        year = dateValue.getFullYear();
    } else if (typeof dateValue === 'string') {
        // If it's a string, try to extract the year
        if (dateValue.includes('-')) {
            // Likely yyyy-mm-dd format
            const dateParts = dateValue.split('-');
            if (dateParts.length === 3) {
                year = parseInt(dateParts[0], 10);
            }
        } else if (dateValue.includes('/')) {
            // Likely mm/dd/yyyy format
            const dateParts = dateValue.split('/');
            if (dateParts.length === 3) {
                year = parseInt(dateParts[2], 10);
            }
        }
    }
    
    // If we couldn't extract a year, assume it's valid
    if (year === undefined) {
        return { isValid: true };
    }
    
    const currentYear = new Date().getFullYear();
    const maxYear = currentYear + maxYearOffset;
    
    if (isNaN(year) || year < minYear || year > maxYear) {
        return {
            isValid: false,
            errorMessage: `Invalid year in date. Year must be between ${minYear} and ${maxYear}.`
        };
    }
    
    return { isValid: true };
}

