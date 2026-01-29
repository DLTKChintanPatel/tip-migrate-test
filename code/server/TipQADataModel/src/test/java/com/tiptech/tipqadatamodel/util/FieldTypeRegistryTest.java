package com.tiptech.tipqadatamodel.util;

import org.junit.Test;
import static org.junit.Assert.*;

public class FieldTypeRegistryTest {

    @Test
    public void testDateOnlyField() {
        assertTrue(FieldTypeRegistry.isDateOnlyField("dateRec"));
        assertFalse(FieldTypeRegistry.isDateTimeField("dateRec"));
    }

    @Test
    public void testDateTimeField() {
        assertTrue(FieldTypeRegistry.isDateTimeField("modifiedDate"));
        assertFalse(FieldTypeRegistry.isDateOnlyField("modifiedDate"));
    }

    @Test
    public void testNullFieldNameDefaultsToDateOnly() {
        assertTrue(FieldTypeRegistry.isDateOnlyField(null));
        assertFalse(FieldTypeRegistry.isDateTimeField(null));
    }

    @Test
    public void testEmptyFieldNameDefaultsToDateOnly() {
        assertTrue(FieldTypeRegistry.isDateOnlyField(""));
        assertFalse(FieldTypeRegistry.isDateTimeField(""));
    }

    @Test
    public void testRegisterAndUnregisterDateTimeField() {
        String testField = "customDateTime";
        assertFalse(FieldTypeRegistry.isDateTimeField(testField));

        FieldTypeRegistry.registerDateTimeField(testField);
        assertTrue(FieldTypeRegistry.isDateTimeField(testField));

        FieldTypeRegistry.unregisterDateTimeField(testField);
        assertFalse(FieldTypeRegistry.isDateTimeField(testField));
    }
}
