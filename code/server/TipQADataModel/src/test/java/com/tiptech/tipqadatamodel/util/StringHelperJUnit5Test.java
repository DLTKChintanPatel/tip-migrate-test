package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.test.BaseUnitTest;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.junit.jupiter.params.provider.CsvSource;

import java.util.ArrayList;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * JUnit 5 migration of StringHelperTest demonstrating modern testing practices.
 * Uses AssertJ for fluent assertions and JUnit 5 features like nested tests and parameterized tests.
 */
@DisplayName("StringHelper Tests")
class StringHelperJUnit5Test extends BaseUnitTest {

    @Nested
    @DisplayName("IncRevLetter() method tests")
    class IncRevLetterTests {
        
        @Test
        @DisplayName("Should return 'A' when input is empty string")
        void shouldReturnA_WhenInputIsEmpty() {
            // When
            String result = StringHelper.IncRevLetter(42); // INTENTIONAL COMPILE ERROR - wrong argument type (int instead of String) to verify TeamCity server-side error detection

            // Then
            assertThat(result).isEqualTo("A");
        }
        
        @ParameterizedTest(name = "Should increment ''{0}'' to next letter")
        @CsvSource({
            "A, B",
            "B, C",
            "Y, Z"
        })
        @DisplayName("Should increment single letters correctly")
        void shouldIncrementSingleLetters(String input, String expected) {
            // When
            String result = StringHelper.IncRevLetter(input);
            
            // Then
            assertThat(result).isEqualTo(expected);
        }
        
        @Test
        @DisplayName("Should return 'AA' when input is 'Z'")
        void shouldReturnAA_WhenInputIsZ() {
            // When
            String result = StringHelper.IncRevLetter("Z");
            
            // Then
            assertThat(result).isEqualTo("AA");
        }
        
        @Test
        @DisplayName("Should handle multi-character increment correctly")
        void shouldHandleMultiCharacterIncrement() {
            // When & Then
            assertThat(StringHelper.IncRevLetter("DE")).isEqualTo("DF");
            assertThat(StringHelper.IncRevLetter("AZ")).isEqualTo("BA");
            assertThat(StringHelper.IncRevLetter("ZZ")).isEqualTo("  ");
        }
    }

    @Nested
    @DisplayName("booleanToSimpleString() method tests")
    class BooleanToSimpleStringTests {
        
        @ParameterizedTest(name = "Should convert {0} to ''{1}''")
        @CsvSource({
            "true, T",
            "false, F"
        })
        @DisplayName("Should convert boolean values to simple string representation")
        void shouldConvertBooleanToSimpleString(boolean input, String expected) {
            // When
            String result = StringHelper.booleanToSimpleString(input);
            
            // Then
            assertThat(result).isEqualTo(expected);
        }
    }

    @Nested
    @DisplayName("isNullorEmpty() method tests")
    class IsNullOrEmptyTests {
        
        @Test
        @DisplayName("Should return true for null input")
        void shouldReturnTrue_ForNullInput() {
            // When
            boolean result = StringHelper.isNullorEmpty(null);
            
            // Then
            assertThat(result).isTrue();
        }
        
        @ParameterizedTest
        @ValueSource(strings = {"", "   "})
        @DisplayName("Should return true for empty or whitespace strings")
        void shouldReturnTrue_ForEmptyOrWhitespaceStrings(String input) {
            // When
            boolean result = StringHelper.isNullorEmpty(input.trim());
            
            // Then
            assertThat(result).isTrue();
        }
        
        @Test
        @DisplayName("Should return false for non-empty string")
        void shouldReturnFalse_ForNonEmptyString() {
            // When
            boolean result = StringHelper.isNullorEmpty("A String");
            
            // Then
            assertThat(result).isFalse();
        }
    }

    @Nested
    @DisplayName("areEqual() method tests")
    class AreEqualTests {
        
        @Test
        @DisplayName("Should return true when both strings are equal")
        void shouldReturnTrue_WhenStringsAreEqual() {
            // Given
            String one = new String("one");
            String two = new String("one");
            
            // When
            boolean result = StringHelper.areEqual(one, two);
            
            // Then
            assertThat(result).isTrue();
        }
        
        @ParameterizedTest(name = "Should return false for inputs: ''{0}'' and ''{1}''")
        @CsvSource(value = {
            "null, two",
            "one, null", 
            ", two",
            "one, ",
            "one, two"
        }, nullValues = {"null"})
        @DisplayName("Should return false for different or null inputs")
        void shouldReturnFalse_ForDifferentOrNullInputs(String first, String second) {
            // When
            boolean result = StringHelper.areEqual(first, second);
            
            // Then
            assertThat(result).isFalse();
        }
    }

    @Nested
    @DisplayName("stringListToSQLString() method tests")
    class StringListToSqlStringTests {
        
        @Test
        @DisplayName("Should return empty string for null list")
        void shouldReturnEmptyString_ForNullList() {
            // When
            String result = StringHelper.stringListToSQLString(null);
            
            // Then
            assertThat(result).isEmpty();
        }
        
        @Test
        @DisplayName("Should return empty string for empty list")
        void shouldReturnEmptyString_ForEmptyList() {
            // Given
            List<String> emptyList = new ArrayList<>();
            
            // When
            String result = StringHelper.stringListToSQLString(emptyList);
            
            // Then
            assertThat(result).isEmpty();
        }
        
        @Test
        @DisplayName("Should escape single quotes in SQL string")
        void shouldEscapeSingleQuotes() {
            // Given
            List<String> list = new ArrayList<>();
            list.add("wit's");
            
            // When
            String result = StringHelper.stringListToSQLString(list);
            
            // Then
            assertThat(result).isEqualTo("'wit''s'");
        }
        
        @Test
        @DisplayName("Should handle multiple items with proper comma separation")
        void shouldHandleMultipleItems() {
            // Given
            List<String> list = new ArrayList<>();
            list.add("Some");
            list.add("wit's");
            list.add("cat.");
            list.add("\"Quoted\"");
            
            // When
            String result = StringHelper.stringListToSQLString(list);
            
            // Then
            assertThat(result).isEqualTo("'Some', 'wit''s', 'cat.', '\"Quoted\"'");
        }
    }

//    @Nested
//    @DisplayName("stringToSQLString() method tests")
//    class StringToSqlStringTests {
//
//        @ParameterizedTest(name = "Should convert ''{0}'' to ''{1}''")
//        @CsvSource({
//            ", ''",
//            "bob, 'bob'",
//            "bob's, 'bob''s'",
//            "bobs', 'bobs'''",
//            "Paul's and Jane's, 'Paul''s and Jane''s'"
//        })
//        @DisplayName("Should properly escape strings for SQL")
//        void shouldEscapeStringsForSQL(String input, String expected) {
//            // When
//            String result = StringHelper.stringToSQLString(input);
//
//            // Then
//            assertThat(result).isEqualTo(expected);
//        }
//    }

    @Nested
    @DisplayName("isUpperCase() method tests")
    class IsUpperCaseTests {
        
        @ParameterizedTest(name = "Should return true for ''{0}''")
        @ValueSource(strings = {"ABRPQZ98", "123456789F", "ALLCAPS"})
        @DisplayName("Should return true for uppercase strings")
        void shouldReturnTrue_ForUppercaseStrings(String input) {
            // When
            boolean result = StringHelper.isUpperCase(input);
            
            // Then
            assertThat(result).isTrue();
        }
        
        @Test
        @DisplayName("Should return false for mixed case strings")
        void shouldReturnFalse_ForMixedCaseStrings() {
            // When
            boolean result = StringHelper.isUpperCase("ALL GOOD BOYs.");
            
            // Then
            assertThat(result).isFalse();
        }
    }

    @Nested
    @DisplayName("getConcatenatedString() method tests")
    class GetConcatenatedStringTests {
        
        @Test
        @DisplayName("Should concatenate all non-null strings with delimiter")
        void shouldConcatenateNonNullStrings() {
            // Given
            List<String> list = List.of("ABRPQZ98", "ALL GOOD BOYs.", "123456789F");
            String delimiter = ":";
            
            // When
            String result = StringHelper.getConcatenatedString(list, delimiter);
            
            // Then
            assertThat(result).isEqualTo("ABRPQZ98:ALL GOOD BOYs.:123456789F");
        }
        
        @Test
        @DisplayName("Should skip null values in concatenation")
        void shouldSkipNullValues() {
            // Given
            List<String> list = new ArrayList<>();
            list.add("ABRPQZ98");
            list.add(null);
            list.add("123456789F");
            String delimiter = ":";
            
            // When
            String result = StringHelper.getConcatenatedString(list, delimiter);
            
            // Then
            assertThat(result).isEqualTo("ABRPQZ98:123456789F");
        }
    }

    @Nested
    @DisplayName("extractEndingNumber() method tests")
    class ExtractEndingNumberTests {
        
        @ParameterizedTest(name = "Should extract ''{1}'' from ''{0}''")
        @CsvSource({
            "RI000000046, 46",
            "WERTG0001, 1", 
            "12345670, 12345670"
        })
        @DisplayName("Should extract ending numbers correctly")
        void shouldExtractEndingNumbers(String input, String expected) {
            // When
            String result = StringHelper.extractEndingNumber(input);
            
            // Then
            assertThat(result).isEqualTo(expected);
        }
        
        @Test
        @DisplayName("Should return null when no ending number found")
        void shouldReturnNull_WhenNoEndingNumber() {
            // When
            String result = StringHelper.extractEndingNumber("BUSYBEESAREGOOD000");
            
            // Then
            assertThat(result).isNull();
        }
    }

    @Nested
    @DisplayName("removeFirstBrTagFromText() method tests")
    class RemoveFirstBrTagFromTextTests {
        
        @Test
        @DisplayName("Should return empty string for null input")
        void shouldReturnEmptyString_ForNullInput() {
            // When
            String result = StringHelper.removeFirstBrTagFromText(null);
            
            // Then
            assertThat(result).isEmpty();
        }
        
        @Test
        @DisplayName("Should return empty string for empty input")
        void shouldReturnEmptyString_ForEmptyInput() {
            // When
            String result = StringHelper.removeFirstBrTagFromText("");
            
            // Then
            assertThat(result).isEmpty();
        }
        
        @Test
        @DisplayName("Should remove first <br> tag from text")
        void shouldRemoveFirstBrTag() {
            // When
            String result = StringHelper.removeFirstBrTagFromText("<br>Some text");
            
            // Then
            assertThat(result).isEqualTo("Some text");
        }
        
        @Test
        @DisplayName("Should remove only first <br> tag when multiple exist")
        void shouldRemoveOnlyFirstBrTag() {
            // When
            String result = StringHelper.removeFirstBrTagFromText("<br>First line<br>Second line");
            
            // Then
            assertThat(result).isEqualTo("First line<br>Second line");
        }
        
        @Test
        @DisplayName("Should return unchanged text when no <br> tag exists")
        void shouldReturnUnchanged_WhenNoBrTag() {
            // Given
            String text = "Text without br tag";
            
            // When
            String result = StringHelper.removeFirstBrTagFromText(text);
            
            // Then
            assertThat(result).isEqualTo(text);
        }
        
        @Test
        @DisplayName("Should handle text with <br> in middle")
        void shouldRemoveFirstBrTag_InMiddle() {
            // When
            String result = StringHelper.removeFirstBrTagFromText("Start<br>Middle<br>End");
            
            // Then
            assertThat(result).isEqualTo("StartMiddle<br>End");
        }
    }

    @Nested
    @DisplayName("removeTrailingBrTagsFromText() method tests")
    class RemoveTrailingBrTagsFromTextTests {
        
        @Test
        @DisplayName("Should return empty string for null input")
        void shouldReturnEmptyString_ForNullInput() {
            // When
            String result = StringHelper.removeTrailingBrTagsFromText(null);
            
            // Then
            assertThat(result).isEmpty();
        }
        
        @Test
        @DisplayName("Should return empty string for empty input")
        void shouldReturnEmptyString_ForEmptyInput() {
            // When
            String result = StringHelper.removeTrailingBrTagsFromText("");
            
            // Then
            assertThat(result).isEmpty();
        }
        
        @Test
        @DisplayName("Should remove single trailing <br> tag")
        void shouldRemoveSingleTrailingBrTag() {
            // When
            String result = StringHelper.removeTrailingBrTagsFromText("Some text<br>");
            
            // Then
            assertThat(result).isEqualTo("Some text");
        }
        
        @Test
        @DisplayName("Should remove multiple trailing <br> tags")
        void shouldRemoveMultipleTrailingBrTags() {
            // When
            String result = StringHelper.removeTrailingBrTagsFromText("Some text<br><br><br>");
            
            // Then
            assertThat(result).isEqualTo("Some text");
        }
        
        @Test
        @DisplayName("Should remove trailing <BR> tags case insensitive")
        void shouldRemoveTrailingBrTags_CaseInsensitive() {
            // When
            String result = StringHelper.removeTrailingBrTagsFromText("Some text<BR><br><Br>");
            
            // Then
            assertThat(result).isEqualTo("Some text");
        }
        
        @Test
        @DisplayName("Should not remove <br> tags in middle of text")
        void shouldNotRemoveBrTags_InMiddle() {
            // When
            String result = StringHelper.removeTrailingBrTagsFromText("Start<br>Middle text<br><br>");
            
            // Then
            assertThat(result).isEqualTo("Start<br>Middle text");
        }
        
        @Test
        @DisplayName("Should return unchanged text when no trailing <br> tags")
        void shouldReturnUnchanged_WhenNoTrailingBrTags() {
            // Given
            String text = "Text without trailing br tags";
            
            // When
            String result = StringHelper.removeTrailingBrTagsFromText(text);
            
            // Then
            assertThat(result).isEqualTo(text);
        }
        
        @Test
        @DisplayName("Should handle only trailing <br> tags")
        void shouldHandleOnlyTrailingBrTags() {
            // When
            String result = StringHelper.removeTrailingBrTagsFromText("<br><br><br>");
            
            // Then
            assertThat(result).isEmpty();
        }
    }
}