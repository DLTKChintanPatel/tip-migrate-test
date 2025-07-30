package com.tiptech.tipqadatamodel.dto;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
@DisplayName("QueryOptionsDTO Tests")
class QueryOptionsDTOTest {

    private QueryOptionsDTO queryOptionsDTO;
    private Date testDate;

    @BeforeEach
    void setUp() {
        queryOptionsDTO = new QueryOptionsDTO();
        testDate = new Date();
    }

    @Nested
    @DisplayName("Offline Non-DB Filter Tests")
    class OfflineNonDbFilterTests {

        @Test
        @DisplayName("Should set and get offline non-DB filter")
        void shouldSetAndGetOfflineNonDbFilter() {
            Map<String, Boolean> offlineFilter = new HashMap<>();
            offlineFilter.put("OFFLINE_NC_COUNT_FILTER", true);
            
            queryOptionsDTO.setOfflineNonDbFilter(offlineFilter);
            
            assertThat(queryOptionsDTO.getOfflineNonDbFilter()).isEqualTo(offlineFilter);
            assertThat(queryOptionsDTO.getOfflineNonDbFilter().get("OFFLINE_NC_COUNT_FILTER")).isTrue();
        }

        @Test
        @DisplayName("Should handle null offline non-DB filter")
        void shouldHandleNullOfflineNonDbFilter() {
            queryOptionsDTO.setOfflineNonDbFilter(null);
            
            assertThat(queryOptionsDTO.getOfflineNonDbFilter()).isNull();
        }

        @Test
        @DisplayName("Should handle empty offline non-DB filter")
        void shouldHandleEmptyOfflineNonDbFilter() {
            Map<String, Boolean> emptyFilter = new HashMap<>();
            queryOptionsDTO.setOfflineNonDbFilter(emptyFilter);
            
            assertThat(queryOptionsDTO.getOfflineNonDbFilter()).isEmpty();
        }

        @Test
        @DisplayName("Should handle multiple offline filter entries")
        void shouldHandleMultipleOfflineFilterEntries() {
            Map<String, Boolean> offlineFilter = new HashMap<>();
            offlineFilter.put("OFFLINE_NC_COUNT_FILTER", true);
            offlineFilter.put("OTHER_FILTER", false);
            
            queryOptionsDTO.setOfflineNonDbFilter(offlineFilter);
            
            assertThat(queryOptionsDTO.getOfflineNonDbFilter()).hasSize(2);
            assertThat(queryOptionsDTO.getOfflineNonDbFilter().get("OFFLINE_NC_COUNT_FILTER")).isTrue();
            assertThat(queryOptionsDTO.getOfflineNonDbFilter().get("OTHER_FILTER")).isFalse();
        }

        @Test
        @DisplayName("Should initialize offline non-DB filter in default constructor")
        void shouldInitializeOfflineNonDbFilterInDefaultConstructor() {
            QueryOptionsDTO newDto = new QueryOptionsDTO();
            
            assertThat(newDto.getOfflineNonDbFilter()).isNotNull();
            assertThat(newDto.getOfflineNonDbFilter()).isEmpty();
        }
    }

    @Nested
    @DisplayName("Constructor Tests")
    class ConstructorTests {

        @Test
        @DisplayName("Should initialize all collections in default constructor")
        void shouldInitializeAllCollectionsInDefaultConstructor() {
            QueryOptionsDTO dto = new QueryOptionsDTO();
            
            assertThat(dto.getJoins()).isNotNull().isInstanceOf(LinkedList.class);
            assertThat(dto.getCriteria()).isNotNull().isInstanceOf(ArrayList.class);
            assertThat(dto.getLists()).isNotNull().isInstanceOf(HashMap.class);
            assertThat(dto.getParameters()).isNotNull().isInstanceOf(HashMap.class);
            assertThat(dto.getDates()).isNotNull().isInstanceOf(HashMap.class);
            assertThat(dto.getSelects()).isNotNull().isInstanceOf(LinkedList.class);
            assertThat(dto.getSpecialRequests()).isNotNull().isInstanceOf(ArrayList.class);
            assertThat(dto.getOfflineNonDbFilter()).isNotNull().isInstanceOf(HashMap.class);
            assertThat(dto.getSkipUtcConversionKeys()).isNotNull().isInstanceOf(HashSet.class);
        }

        @Test
        @DisplayName("Should initialize with provided parameters in parameterized constructor")
        void shouldInitializeWithProvidedParametersInParameterizedConstructor() {
            List<String> joins = new ArrayList<>();
            joins.add("JOIN test_table");
            
            List<String> criteria = new ArrayList<>();
            criteria.add("test_criteria");
            
            Map<String, List> variables = new HashMap<>();
            variables.put("testVar", new ArrayList<>());
            
            Map<String, Date> dates = new HashMap<>();
            dates.put("testDate", testDate);
            
            QueryOptionsDTO dto = new QueryOptionsDTO(joins, criteria, variables, dates);
            
            assertThat(dto.getJoins()).isEqualTo(joins);
            assertThat(dto.getCriteria()).isEqualTo(criteria);
            assertThat(dto.getLists()).isEqualTo(variables);
            assertThat(dto.getDates()).isEqualTo(dates);
        }

        @Test
        @DisplayName("Should handle null parameters in parameterized constructor")
        void shouldHandleNullParametersInParameterizedConstructor() {
            QueryOptionsDTO dto = new QueryOptionsDTO(null, null, null, null);
            
            assertThat(dto.getJoins()).isNotNull().isEmpty();
            assertThat(dto.getCriteria()).isNotNull().isEmpty();
            assertThat(dto.getLists()).isNotNull().isEmpty();
            assertThat(dto.getDates()).isNotNull().isEmpty();
        }

        @Test
        @DisplayName("Should initialize with joins and criteria only constructor")
        void shouldInitializeWithJoinsAndCriteriaOnlyConstructor() {
            List<String> joins = new ArrayList<>();
            joins.add("JOIN test_table");
            
            List<String> criteria = new ArrayList<>();
            criteria.add("test_criteria");
            
            QueryOptionsDTO dto = new QueryOptionsDTO(joins, criteria);
            
            assertThat(dto.getJoins()).isEqualTo(joins);
            assertThat(dto.getCriteria()).isEqualTo(criteria);
            assertThat(dto.getLists()).isNotNull().isEmpty();
        }
    }

    @Nested
    @DisplayName("Skip UTC Conversion Tests")
    class SkipUtcConversionTests {

        @Test
        @DisplayName("Should add skip UTC conversion key")
        void shouldAddSkipUtcConversionKey() {
            queryOptionsDTO.addSkipUtcConversionKey("testKey");
            
            assertThat(queryOptionsDTO.getSkipUtcConversionKeys()).contains("testKey");
            assertThat(queryOptionsDTO.shouldSkipUtcConversion("testKey")).isTrue();
        }

        @Test
        @DisplayName("Should handle null skip UTC conversion keys")
        void shouldHandleNullSkipUtcConversionKeys() {
            queryOptionsDTO.setSkipUtcConversionKeys(null);
            
            assertThat(queryOptionsDTO.shouldSkipUtcConversion("testKey")).isFalse();
        }

        @Test
        @DisplayName("Should add key when skip UTC conversion keys is null")
        void shouldAddKeyWhenSkipUtcConversionKeysIsNull() {
            queryOptionsDTO.setSkipUtcConversionKeys(null);
            queryOptionsDTO.addSkipUtcConversionKey("testKey");
            
            assertThat(queryOptionsDTO.getSkipUtcConversionKeys()).isNotNull();
            assertThat(queryOptionsDTO.getSkipUtcConversionKeys()).contains("testKey");
        }

        @Test
        @DisplayName("Should handle multiple skip UTC conversion keys")
        void shouldHandleMultipleSkipUtcConversionKeys() {
            queryOptionsDTO.addSkipUtcConversionKey("key1");
            queryOptionsDTO.addSkipUtcConversionKey("key2");
            
            assertThat(queryOptionsDTO.getSkipUtcConversionKeys()).containsExactlyInAnyOrder("key1", "key2");
            assertThat(queryOptionsDTO.shouldSkipUtcConversion("key1")).isTrue();
            assertThat(queryOptionsDTO.shouldSkipUtcConversion("key2")).isTrue();
            assertThat(queryOptionsDTO.shouldSkipUtcConversion("key3")).isFalse();
        }
    }

    @Nested
    @DisplayName("Join Management Tests")
    class JoinManagementTests {

        @Test
        @DisplayName("Should add join when search key not found")
        void shouldAddJoinWhenSearchKeyNotFound() {
            queryOptionsDTO.addJoin("uniqueKey", "JOIN unique_table");
            
            assertThat(queryOptionsDTO.getJoins()).contains("JOIN unique_table");
        }

        @Test
        @DisplayName("Should not add duplicate join when search key found")
        void shouldNotAddDuplicateJoinWhenSearchKeyFound() {
            List<String> joins = new ArrayList<>();
            joins.add("JOIN existing_table WITH existing_key");
            queryOptionsDTO.setJoins(joins);
            
            queryOptionsDTO.addJoin("existing_key", "JOIN existing_table WITH existing_key");
            
            assertThat(queryOptionsDTO.getJoins()).hasSize(1);
        }
    }

    @Nested
    @DisplayName("Basic Field Tests")
    class BasicFieldTests {

        @Test
        @DisplayName("Should set and get joins")
        void shouldSetAndGetJoins() {
            List<String> joins = new ArrayList<>();
            joins.add("JOIN table1");
            joins.add("JOIN table2");
            
            queryOptionsDTO.setJoins(joins);
            
            assertThat(queryOptionsDTO.getJoins()).isEqualTo(joins);
        }

        @Test
        @DisplayName("Should set and get criteria")
        void shouldSetAndGetCriteria() {
            List<String> criteria = new ArrayList<>();
            criteria.add("criteria1");
            criteria.add("criteria2");
            
            queryOptionsDTO.setCriteria(criteria);
            
            assertThat(queryOptionsDTO.getCriteria()).isEqualTo(criteria);
        }

        @Test
        @DisplayName("Should set and get lists")
        void shouldSetAndGetLists() {
            Map<String, List> lists = new HashMap<>();
            lists.put("list1", new ArrayList<>());
            
            queryOptionsDTO.setLists(lists);
            
            assertThat(queryOptionsDTO.getLists()).isEqualTo(lists);
        }

        @Test
        @DisplayName("Should set and get parameters")
        void shouldSetAndGetParameters() {
            Map<String, Object> parameters = new HashMap<>();
            parameters.put("param1", "value1");
            
            queryOptionsDTO.setParameters(parameters);
            
            assertThat(queryOptionsDTO.getParameters()).isEqualTo(parameters);
        }

        @Test
        @DisplayName("Should set and get dates")
        void shouldSetAndGetDates() {
            Map<String, Date> dates = new HashMap<>();
            dates.put("date1", testDate);
            
            queryOptionsDTO.setDates(dates);
            
            assertThat(queryOptionsDTO.getDates()).isEqualTo(dates);
        }

        @Test
        @DisplayName("Should set and get selects")
        void shouldSetAndGetSelects() {
            List<SelectDTO> selects = new ArrayList<>();
            SelectDTO selectDto = new SelectDTO();
            selects.add(selectDto);
            
            queryOptionsDTO.setSelects(selects);
            
            assertThat(queryOptionsDTO.getSelects()).isEqualTo(selects);
        }

        @Test
        @DisplayName("Should set and get special requests")
        void shouldSetAndGetSpecialRequests() {
            List<QuerySpecificDTO> specialRequests = new ArrayList<>();
            QuerySpecificDTO querySpecificDto = new QuerySpecificDTO();
            specialRequests.add(querySpecificDto);
            
            queryOptionsDTO.setSpecialRequests(specialRequests);
            
            assertThat(queryOptionsDTO.getSpecialRequests()).isEqualTo(specialRequests);
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("Should handle complete QueryOptionsDTO setup")
        void shouldHandleCompleteQueryOptionsDTOSetup() {
            List<String> joins = new ArrayList<>();
            joins.add("JOIN table1");
            
            List<String> criteria = new ArrayList<>();
            criteria.add("WHERE field = value");
            
            Map<String, List> lists = new HashMap<>();
            lists.put("paramList", new ArrayList<>());
            
            Map<String, Object> parameters = new HashMap<>();
            parameters.put("param1", "value1");
            
            Map<String, Date> dates = new HashMap<>();
            dates.put("date1", testDate);
            
            List<SelectDTO> selects = new ArrayList<>();
            selects.add(new SelectDTO());
            
            List<QuerySpecificDTO> specialRequests = new ArrayList<>();
            specialRequests.add(new QuerySpecificDTO());
            
            Map<String, Boolean> offlineFilter = new HashMap<>();
            offlineFilter.put("OFFLINE_NC_COUNT_FILTER", true);
            
            Set<String> skipUtcKeys = new HashSet<>();
            skipUtcKeys.add("skipKey1");
            
            queryOptionsDTO.setJoins(joins);
            queryOptionsDTO.setCriteria(criteria);
            queryOptionsDTO.setLists(lists);
            queryOptionsDTO.setParameters(parameters);
            queryOptionsDTO.setDates(dates);
            queryOptionsDTO.setSelects(selects);
            queryOptionsDTO.setSpecialRequests(specialRequests);
            queryOptionsDTO.setOfflineNonDbFilter(offlineFilter);
            queryOptionsDTO.setSkipUtcConversionKeys(skipUtcKeys);
            
            assertThat(queryOptionsDTO.getJoins()).isEqualTo(joins);
            assertThat(queryOptionsDTO.getCriteria()).isEqualTo(criteria);
            assertThat(queryOptionsDTO.getLists()).isEqualTo(lists);
            assertThat(queryOptionsDTO.getParameters()).isEqualTo(parameters);
            assertThat(queryOptionsDTO.getDates()).isEqualTo(dates);
            assertThat(queryOptionsDTO.getSelects()).isEqualTo(selects);
            assertThat(queryOptionsDTO.getSpecialRequests()).isEqualTo(specialRequests);
            assertThat(queryOptionsDTO.getOfflineNonDbFilter()).isEqualTo(offlineFilter);
            assertThat(queryOptionsDTO.getSkipUtcConversionKeys()).isEqualTo(skipUtcKeys);
        }
    }

    @Nested
    @DisplayName("Edge Cases Tests")
    class EdgeCasesTests {

        @Test
        @DisplayName("Should handle all null values")
        void shouldHandleAllNullValues() {
            queryOptionsDTO.setJoins(null);
            queryOptionsDTO.setCriteria(null);
            queryOptionsDTO.setLists(null);
            queryOptionsDTO.setParameters(null);
            queryOptionsDTO.setDates(null);
            queryOptionsDTO.setSelects(null);
            queryOptionsDTO.setSpecialRequests(null);
            queryOptionsDTO.setOfflineNonDbFilter(null);
            queryOptionsDTO.setSkipUtcConversionKeys(null);
            
            assertThat(queryOptionsDTO.getJoins()).isNull();
            assertThat(queryOptionsDTO.getCriteria()).isNull();
            assertThat(queryOptionsDTO.getLists()).isNull();
            assertThat(queryOptionsDTO.getParameters()).isNull();
            assertThat(queryOptionsDTO.getDates()).isNull();
            assertThat(queryOptionsDTO.getSelects()).isNull();
            assertThat(queryOptionsDTO.getSpecialRequests()).isNull();
            assertThat(queryOptionsDTO.getOfflineNonDbFilter()).isNull();
            assertThat(queryOptionsDTO.getSkipUtcConversionKeys()).isNull();
        }

        @Test
        @DisplayName("Should handle empty collections")
        void shouldHandleEmptyCollections() {
            queryOptionsDTO.setJoins(new ArrayList<>());
            queryOptionsDTO.setCriteria(new ArrayList<>());
            queryOptionsDTO.setLists(new HashMap<>());
            queryOptionsDTO.setParameters(new HashMap<>());
            queryOptionsDTO.setDates(new HashMap<>());
            queryOptionsDTO.setSelects(new ArrayList<>());
            queryOptionsDTO.setSpecialRequests(new ArrayList<>());
            queryOptionsDTO.setOfflineNonDbFilter(new HashMap<>());
            queryOptionsDTO.setSkipUtcConversionKeys(new HashSet<>());
            
            assertThat(queryOptionsDTO.getJoins()).isEmpty();
            assertThat(queryOptionsDTO.getCriteria()).isEmpty();
            assertThat(queryOptionsDTO.getLists()).isEmpty();
            assertThat(queryOptionsDTO.getParameters()).isEmpty();
            assertThat(queryOptionsDTO.getDates()).isEmpty();
            assertThat(queryOptionsDTO.getSelects()).isEmpty();
            assertThat(queryOptionsDTO.getSpecialRequests()).isEmpty();
            assertThat(queryOptionsDTO.getOfflineNonDbFilter()).isEmpty();
            assertThat(queryOptionsDTO.getSkipUtcConversionKeys()).isEmpty();
        }
    }
}