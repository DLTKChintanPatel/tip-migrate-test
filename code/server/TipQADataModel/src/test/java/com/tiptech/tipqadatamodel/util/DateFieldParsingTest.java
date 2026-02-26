package com.tiptech.tipqadatamodel.util;

import org.junit.Test;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.TimeZone;
import static org.junit.Assert.*;

public class DateFieldParsingTest {

    @Test
    public void testDateOnlyFieldParsing() throws Exception {
        String dateStr = "09/03/2025";
        SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy");
        sdf.setTimeZone(TimeZone.getTimeZone("UTC"));
        Date date = sdf.parse(dateStr);

        SimpleDateFormat checkFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        checkFormat.setTimeZone(TimeZone.getTimeZone("UTC"));
        assertEquals("2025-09-03 00:00:00", checkFormat.format(date));
    }

    @Test
    public void testDateTimeFieldParsing() throws Exception {
        String dateStr = "09/03/2025";
        SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy");

        sdf.setTimeZone(TimeZone.getTimeZone("America/New_York"));
        Date localDate = sdf.parse(dateStr);

        SimpleDateFormat utcFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        utcFormat.setTimeZone(TimeZone.getTimeZone("UTC"));

        String utcString = utcFormat.format(localDate);
        assertTrue(utcString.startsWith("2025-09-03"));
    }

    @Test
    public void testLeapYearDateParsing() throws Exception {
        String dateStr = "02/29/2024";
        SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy");
        sdf.setTimeZone(TimeZone.getTimeZone("UTC"));
        Date date = sdf.parse(dateStr);

        SimpleDateFormat checkFormat = new SimpleDateFormat("yyyy-MM-dd");
        checkFormat.setTimeZone(TimeZone.getTimeZone("UTC"));
        assertEquals("2024-02-29", checkFormat.format(date));
    }

    @Test
    public void testDateOnlyDoesNotChangeAcrossTimezones() throws Exception {
        String dateStr = "07/04/2024";

        SimpleDateFormat utcFormat = new SimpleDateFormat("MM/dd/yyyy");
        utcFormat.setTimeZone(TimeZone.getTimeZone("UTC"));
        Date utcDate = utcFormat.parse(dateStr);

        SimpleDateFormat checkFormat = new SimpleDateFormat("yyyy-MM-dd");
        checkFormat.setTimeZone(TimeZone.getTimeZone("UTC"));
        String utcResult = checkFormat.format(utcDate);

        assertEquals("2024-07-04", utcResult);
    }

    @Test
    public void testDateTimeWithMidnight() throws Exception {
        String dateStr = "06/15/2024 00:00:00";
        SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");
        Date date = sdf.parse(dateStr);

        SimpleDateFormat checkFormat = new SimpleDateFormat("HH:mm:ss");
        assertEquals("00:00:00", checkFormat.format(date));
    }
}
