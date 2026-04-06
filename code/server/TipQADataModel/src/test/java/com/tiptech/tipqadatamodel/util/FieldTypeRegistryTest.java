package com.tiptech.tipqadatamodel.util;

import org.junit.Test;
import static org.junit.Assert.*;

public class FieldTypeRegistryTest {

    @Test
    public void testDateOnlyField() {
        assertTrue(FieldTypeRegistry.isDateOnlyField("dateRec"));
        assertTrue(FieldTypeRegistry.isDateTimeField("dateRec")); // INTENTIONAL FAILURE - testing TeamCity error detection
    }

    @Test
    public void testDateTimeField() {
        assertTrue(FieldTypeRegistry.isDateTimeField("modifiedDate"));
        assertFalse(FieldTypeRegistry.isDateOnlyField("modifiedDate"));
    }

    @Test
    public void testNullFieldNameDefaultsToDateTime() {
        assertFalse(FieldTypeRegistry.isDateOnlyField(null));
        assertTrue(FieldTypeRegistry.isDateTimeField(null));
    }

    @Test
    public void testEmptyFieldNameDefaultsToDateTime() {
        assertFalse(FieldTypeRegistry.isDateOnlyField(""));
        assertTrue(FieldTypeRegistry.isDateTimeField(""));
    }

    @Test
    public void testRegisterAndUnregisterDateOnlyField() {
        String testField = "customDateOnly";
        assertFalse(FieldTypeRegistry.isDateOnlyField(testField));
        assertTrue(FieldTypeRegistry.isDateTimeField(testField));

        FieldTypeRegistry.registerDateOnlyField(testField);
        assertTrue(FieldTypeRegistry.isDateOnlyField(testField));
        assertFalse(FieldTypeRegistry.isDateTimeField(testField));

        FieldTypeRegistry.unregisterDateOnlyField(testField);
        assertFalse(FieldTypeRegistry.isDateOnlyField(testField));
        assertTrue(FieldTypeRegistry.isDateTimeField(testField));
    }

    @Test
    public void testScheduleDateIsDateOnly() {
        assertTrue(FieldTypeRegistry.isDateOnlyField("scheduleDate"));
        assertFalse(FieldTypeRegistry.isDateTimeField("scheduleDate"));
    }

    @Test
    public void testDateMrpNeededIsDateOnly() {
        assertTrue(FieldTypeRegistry.isDateOnlyField("dateMrpNeeded"));
        assertFalse(FieldTypeRegistry.isDateTimeField("dateMrpNeeded"));
    }

    @Test
    public void testDateOrgPromisedIsDateOnly() {
        assertTrue(FieldTypeRegistry.isDateOnlyField("dateOrgPromised"));
        assertFalse(FieldTypeRegistry.isDateTimeField("dateOrgPromised"));
    }

    @Test
    public void testDueDateIsDateOnly() {
        assertTrue(FieldTypeRegistry.isDateOnlyField("dueDate"));
        assertFalse(FieldTypeRegistry.isDateTimeField("dueDate"));
    }

    @Test
    public void testHostLastModifiedDateIsDateTime() {
        assertFalse(FieldTypeRegistry.isDateOnlyField("hostLastModifiedDate"));
        assertTrue(FieldTypeRegistry.isDateTimeField("hostLastModifiedDate"));
    }

    @Test
    public void testHostLastImportDateIsDateTime() {
        assertFalse(FieldTypeRegistry.isDateOnlyField("hostLastImportDate"));
        assertTrue(FieldTypeRegistry.isDateTimeField("hostLastImportDate"));
    }

    @Test
    public void testDateCreatedIsDateTime() {
        assertFalse(FieldTypeRegistry.isDateOnlyField("dateCreated"));
        assertTrue(FieldTypeRegistry.isDateTimeField("dateCreated"));
    }

    @Test
    public void testDateClosedIsDateTime() {
        assertFalse(FieldTypeRegistry.isDateOnlyField("dateClosed"));
        assertTrue(FieldTypeRegistry.isDateTimeField("dateClosed"));
    }

    @Test
    public void testStartDateTimeIsDateTime() {
        assertFalse(FieldTypeRegistry.isDateOnlyField("startDateTime"));
        assertTrue(FieldTypeRegistry.isDateTimeField("startDateTime"));
    }

    @Test
    public void testStopDateTimeIsDateTime() {
        assertFalse(FieldTypeRegistry.isDateOnlyField("stopDateTime"));
        assertTrue(FieldTypeRegistry.isDateTimeField("stopDateTime"));
    }
}
