// MIGRATION: Fixed moment import for esModuleInterop compatibility
import * as moment from "moment";

/** Convert string date into javascript object */
export function frmtDateToDate(strDate: any, ignoreSeconds?: boolean): Date | null {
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
export function frmtDateToDateWithoutTime(strDate: any): Date | null {
    if (strDate) {
        let date = getNewDate(strDate);
        date.setHours(0, 0, 0, 0);
        return date;
    } else {
        return null;
    }
}

/** Convert date object into mm/dd/yyyy format */
export function dateToFrmtDate(dateObj: any): string | null {
    if (dateObj) {
        let date = getNewDate(dateObj);
        return (moment as any)(date).format("MM/DD/YYYY")
    } else {
        return null;
    }
}

//Convert date object into yyyy-mm-dd
export function dateToFrmtDateYyyyMmDd(dateObj: any): string | null {
    if (dateObj) {
        let date = getNewDate(dateObj);
        
        return (moment as any)(date).format("YYYY-MM-DD")
    } else {
        return null;
    }
}

//Convert date object into detailed date string (mm/dd/yyy hh:mm:ss am/pm)
export function dateToFrmtDateDetailed(dateObj: any): string | null {
    if (dateObj) {
        let date = getNewDate(dateObj);
        return (moment as any)(date).format("MM/DD/YYYY hh:mm:ss a");
    }
    return null;
}

//Convert date object into local date time string (yyyy-mm-dd hh:mm am/pm)
export function dateToFrmtLocalDateTime(dateObj: any): string | null {
    if (dateObj) {
        let date = getNewDate(dateObj);
        return (moment as any)(date).format("YYYY-MM-DDThh:mm");
    }
    return null;
}

/**
 * 
 * @deprecated Use dateToFrmtDateDetailed instead
 */
export function dateToFrmtDateDetailedCorrectHours(dateObj: any): string | null {
    return dateToFrmtDateDetailed(dateObj);
}

//Convert date object into detailed date string (mm/dd/yyy HH:mm:ss)
export function dateToFrmtDateDetailedWithoutAmPm(dateObj: any, includeMilliSeconds?: boolean): string | null {
    if (dateObj) {
        let date = getNewDate(dateObj);
        let format = "MM/DD/YYYY HH:mm:ss";
        if(includeMilliSeconds) {
            format += ".SSS"
        }
        return (moment as any)(date).format(format);
    }
    return null;
}

export function dateToFrmtDateDetailsWithMilliSeconds(dateObj: any): string | null {
    return dateToFrmtDateDetailedWithoutAmPm(dateObj, true)
}

//Convert date object/string into detailedDate string for DB saving (MM/dd/yyyy HH:mm:ss.SSS)
/**
 * @deprecated use dateToFrmtDateDetailsWithMilliSeconds or dateToFrmtDateDetailedWithoutAmPm instead
 */
export function frmtDateDetailedToDate(dateObj: any, ignoreMilliSeconds?: boolean): string | null {
    if (dateObj) {
        return dateToFrmtDateDetailedWithoutAmPm(dateObj, !ignoreMilliSeconds)
    } else {
        return null;
    }
}

export function getNewDate(dateObj: any): Date {
    let formattedDate = (moment as any)(dateObj).format("MM/DD/YYYY hh:mm:ss.SSS a");
    return new Date(formattedDate);
}

export function compareDateWithoutTime(dateObj1: any, dateObj2: any): number {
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
 * Takes a date object or string and returns a formatted date string with the current time.
 * This function preserves the date portion of the input date but replaces the time portion
 * with the current time.
 * 
 * @param dateObj - The date object or string to format. Can be any value accepted by (moment as any)().
 * @returns A formatted date string in the format "MM/DD/YYYY hh:mm:ss a" with the current time,
 *          or null if the input is falsy.
 */
export function formatDateWithCurrentTime(dateObj: any): string | null {
    if (dateObj) {
        let inputDate = (moment as any)(getNewDate(dateObj)); // Parses your input date
        let now = (moment as any)(); // Current date and time

        // Set the time of the input date to current time
        inputDate.set({
            hour: now.hour(),
            minute: now.minute(),
            second: now.second(),
            //millisecond: now.millisecond()
        });

        return dateToFrmtDateDetailed(inputDate);
    }
    return null;
}
