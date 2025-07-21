package com.tiptech.tipqadatamodel.dto;

import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.HashMap;
import java.util.Map;
import java.util.function.BinaryOperator;
import java.util.function.Consumer;
import java.util.function.UnaryOperator;

import static org.assertj.core.api.Assertions.assertThat;

@ExtendWith(MockitoExtension.class)
@DisplayName("PaginationQueryParams Tests")
class PaginationQueryParamsTest {

    @Mock
    private QueryOptionsDTO mockQueryOptions;

    @Mock
    private CteQueryResponseDTO mockBaseCte;

    @Mock
    private NativeQuery<Object[]> mockNativeQuery;

    private Map<String, String> testLoadOptions;
    private Map<String, Map<String, String>> testColumnMapping;

    @BeforeEach
    void setUp() {
        setupTestData();
    }

    private void setupTestData() {
        testLoadOptions = new HashMap<>();
        testLoadOptions.put("skip", "0");
        testLoadOptions.put("take", "25");
        testLoadOptions.put("filter", "[\"chSn\", \">\", \"1000\"]");

        testColumnMapping = new HashMap<>();
        Map<String, String> chSnMapping = new HashMap<>();
        chSnMapping.put("dbName", "CH_HEADER");
        chSnMapping.put("columnName1", "CHSN");
        testColumnMapping.put("chSn", chSnMapping);
    }

    @Nested
    @DisplayName("Builder Pattern Tests")
    class BuilderPatternTests {

        @Test
        @DisplayName("Should build PaginationQueryParams with all parameters using builder")
        void shouldBuildPaginationQueryParamsWithAllParameters() {
            UnaryOperator<String> filterModifier = filter -> filter + " AND ACTIVE = 'T'";
            UnaryOperator<String> sortModifier = sort -> sort.replace("#", "");
            BinaryOperator<String> additionalFilter = (source, target) -> 
                ", " + target + " AS (SELECT * FROM " + source + " WHERE STATUS = 'ACTIVE')";
            Consumer<NativeQuery<Object[]>> parameterSetter = query -> query.setParameter("test", "value");

            PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(mockQueryOptions)
                .loadOptions(testLoadOptions)
                .exportingData(false)
                .baseCte(mockBaseCte)
                .defaultOrderByColumn("CHSN")
                .columnMapping(testColumnMapping)
                .filterClauseModifier(filterModifier)
                .sortClauseModifier(sortModifier)
                .exportRestrictionConfig("CH_HEADER", "PART_NUMBER", true)
                .additionalFilterApplier(additionalFilter)
                .queryParametersSetter(parameterSetter)
                .build();

            assertThat(params.getqOptions()).isEqualTo(mockQueryOptions);
            assertThat(params.getLoadOptions()).isEqualTo(testLoadOptions);
            assertThat(params.getExportingData()).isFalse();
            assertThat(params.getBaseCte()).isEqualTo(mockBaseCte);
            assertThat(params.getDefaultOrderByColumn()).isEqualTo("CHSN");
            assertThat(params.getColumnMapping()).isEqualTo(testColumnMapping);
            assertThat(params.getFilterClauseModifier()).isEqualTo(filterModifier);
            assertThat(params.getSortClauseModifier()).isEqualTo(sortModifier);
            assertThat(params.getExportRestrictionConfig()).isNotNull();
            assertThat(params.getAdditionalFilterApplier()).isEqualTo(additionalFilter);
            assertThat(params.getQueryParametersSetter()).isEqualTo(parameterSetter);
        }

        @Test
        @DisplayName("Should build minimal PaginationQueryParams using builder")
        void shouldBuildMinimalPaginationQueryParamsUsingBuilder() {
            PaginationQueryParams params = PaginationQueryParams.builder()
                .baseCte(mockBaseCte)
                .defaultOrderByColumn("CHSN")
                .build();

            assertThat(params.getBaseCte()).isEqualTo(mockBaseCte);
            assertThat(params.getDefaultOrderByColumn()).isEqualTo("CHSN");
            assertThat(params.getqOptions()).isNull();
            assertThat(params.getLoadOptions()).isNull();
            assertThat(params.getExportingData()).isNull();
            assertThat(params.getColumnMapping()).isNull();
        }

        @Test
        @DisplayName("Should create new builder instance")
        void shouldCreateNewBuilderInstance() {
            PaginationQueryParams.Builder builder1 = PaginationQueryParams.builder();
            PaginationQueryParams.Builder builder2 = PaginationQueryParams.builder();

            assertThat(builder1).isNotSameAs(builder2);
        }
    }

    @Nested
    @DisplayName("Export Restriction Config Tests")
    class ExportRestrictionConfigTests {

        @Test
        @DisplayName("Should create ExportRestrictionConfig with all parameters")
        void shouldCreateExportRestrictionConfigWithAllParameters() {
            String pnSourceTable = "CH_HEADER";
            String pnColumn = "PART_NUMBER";
            boolean useOrigBu = true;

            PaginationQueryParams.ExportRestrictionConfig config = 
                new PaginationQueryParams.ExportRestrictionConfig(pnSourceTable, pnColumn, useOrigBu);

            assertThat(config.getPnSourceTable()).isEqualTo(pnSourceTable);
            assertThat(config.getPnColumn()).isEqualTo(pnColumn);
            assertThat(config.isUseOrigBu()).isTrue();
        }

        @Test
        @DisplayName("Should set and get ExportRestrictionConfig properties")
        void shouldSetAndGetExportRestrictionConfigProperties() {
            PaginationQueryParams.ExportRestrictionConfig config = 
                new PaginationQueryParams.ExportRestrictionConfig("", "", false);

            config.setPnSourceTable("AM_HEADER");
            config.setPnColumn("ITEM_NUMBER");
            config.setUseOrigBu(true);

            assertThat(config.getPnSourceTable()).isEqualTo("AM_HEADER");
            assertThat(config.getPnColumn()).isEqualTo("ITEM_NUMBER");
            assertThat(config.isUseOrigBu()).isTrue();
        }

        @Test
        @DisplayName("Should build params with export restriction config using builder")
        void shouldBuildParamsWithExportRestrictionConfigUsingBuilder() {
            PaginationQueryParams params = PaginationQueryParams.builder()
                .baseCte(mockBaseCte)
                .defaultOrderByColumn("CHSN")
                .exportRestrictionConfig("CH_HEADER", "PART_NUMBER", false)
                .build();

            assertThat(params.getExportRestrictionConfig()).isNotNull();
            assertThat(params.getExportRestrictionConfig().getPnSourceTable()).isEqualTo("CH_HEADER");
            assertThat(params.getExportRestrictionConfig().getPnColumn()).isEqualTo("PART_NUMBER");
            assertThat(params.getExportRestrictionConfig().isUseOrigBu()).isFalse();
        }
    }

    @Nested
    @DisplayName("Getters and Setters Tests")
    class GettersAndSettersTests {

        private PaginationQueryParams params;

        @BeforeEach
        void setUp() {
            params = new PaginationQueryParams();
        }

        @Test
        @DisplayName("Should set and get qOptions")
        void shouldSetAndGetQOptions() {
            params.setqOptions(mockQueryOptions);
            
            assertThat(params.getqOptions()).isEqualTo(mockQueryOptions);
        }

        @Test
        @DisplayName("Should set and get loadOptions")
        void shouldSetAndGetLoadOptions() {
            params.setLoadOptions(testLoadOptions);
            
            assertThat(params.getLoadOptions()).isEqualTo(testLoadOptions);
        }

        @Test
        @DisplayName("Should set and get exportingData")
        void shouldSetAndGetExportingData() {
            params.setExportingData(true);
            
            assertThat(params.getExportingData()).isTrue();
        }

        @Test
        @DisplayName("Should set and get baseCte")
        void shouldSetAndGetBaseCte() {
            params.setBaseCte(mockBaseCte);
            
            assertThat(params.getBaseCte()).isEqualTo(mockBaseCte);
        }

        @Test
        @DisplayName("Should set and get defaultOrderByColumn")
        void shouldSetAndGetDefaultOrderByColumn() {
            String defaultColumn = "CREATED_DATE";
            params.setDefaultOrderByColumn(defaultColumn);
            
            assertThat(params.getDefaultOrderByColumn()).isEqualTo(defaultColumn);
        }

        @Test
        @DisplayName("Should set and get columnMapping")
        void shouldSetAndGetColumnMapping() {
            params.setColumnMapping(testColumnMapping);
            
            assertThat(params.getColumnMapping()).isEqualTo(testColumnMapping);
        }

        @Test
        @DisplayName("Should set and get filterClauseModifier")
        void shouldSetAndGetFilterClauseModifier() {
            UnaryOperator<String> modifier = filter -> filter + " AND ACTIVE = 'T'";
            params.setFilterClauseModifier(modifier);
            
            assertThat(params.getFilterClauseModifier()).isEqualTo(modifier);
            assertThat(params.getFilterClauseModifier().apply("WHERE 1=1")).isEqualTo("WHERE 1=1 AND ACTIVE = 'T'");
        }

        @Test
        @DisplayName("Should set and get sortClauseModifier")
        void shouldSetAndGetSortClauseModifier() {
            UnaryOperator<String> modifier = sort -> sort.replace("ORDER BY", "ORDER BY CASE WHEN PRIORITY IS NULL THEN 1 ELSE 0 END,");
            params.setSortClauseModifier(modifier);
            
            assertThat(params.getSortClauseModifier()).isEqualTo(modifier);
        }

        @Test
        @DisplayName("Should set and get exportRestrictionConfig")
        void shouldSetAndGetExportRestrictionConfig() {
            PaginationQueryParams.ExportRestrictionConfig config = 
                new PaginationQueryParams.ExportRestrictionConfig("TABLE", "COLUMN", true);
            params.setExportRestrictionConfig(config);
            
            assertThat(params.getExportRestrictionConfig()).isEqualTo(config);
        }

        @Test
        @DisplayName("Should set and get additionalFilterApplier")
        void shouldSetAndGetAdditionalFilterApplier() {
            BinaryOperator<String> filterApplier = (source, target) -> 
                ", " + target + " AS (SELECT * FROM " + source + " WHERE STATUS = 'ACTIVE')";
            params.setAdditionalFilterApplier(filterApplier);
            
            assertThat(params.getAdditionalFilterApplier()).isEqualTo(filterApplier);
            String result = params.getAdditionalFilterApplier().apply("SourceCTE", "FilteredCTE");
            assertThat(result).contains("FilteredCTE");
            assertThat(result).contains("SourceCTE");
            assertThat(result).contains("STATUS = 'ACTIVE'");
        }

        @Test
        @DisplayName("Should set and get queryParametersSetter")
        void shouldSetAndGetQueryParametersSetter() {
            Consumer<NativeQuery<Object[]>> parameterSetter = query -> query.setParameter("loginId", "testUser");
            params.setQueryParametersSetter(parameterSetter);
            
            assertThat(params.getQueryParametersSetter()).isEqualTo(parameterSetter);
        }
    }

    @Nested
    @DisplayName("Functional Interface Tests")
    class FunctionalInterfaceTests {

        @Test
        @DisplayName("Should apply filter clause modifier correctly")
        void shouldApplyFilterClauseModifierCorrectly() {
            UnaryOperator<String> filterModifier = filter -> {
                if (filter.isEmpty()) {
                    return "1 = 1";
                }
                return "(" + filter + ") AND R_STATUS = 'A'";
            };

            PaginationQueryParams params = PaginationQueryParams.builder()
                .filterClauseModifier(filterModifier)
                .build();

            assertThat(params.getFilterClauseModifier().apply("")).isEqualTo("1 = 1");
            assertThat(params.getFilterClauseModifier().apply("CHSN > 1000"))
                .isEqualTo("(CHSN > 1000) AND R_STATUS = 'A'");
        }

        @Test
        @DisplayName("Should apply sort clause modifier correctly")
        void shouldApplySortClauseModifierCorrectly() {
            UnaryOperator<String> sortModifier = sort -> 
                sort.replaceAll("#(\\w+)", "CASE WHEN $1 IS NULL THEN '' ELSE $1 END");

            PaginationQueryParams params = PaginationQueryParams.builder()
                .sortClauseModifier(sortModifier)
                .build();

            String result = params.getSortClauseModifier().apply("ORDER BY #customerName ASC");
            assertThat(result).contains("CASE WHEN customerName IS NULL");
        }

        @Test
        @DisplayName("Should apply additional filter correctly")
        void shouldApplyAdditionalFilterCorrectly() {
            BinaryOperator<String> additionalFilter = (source, target) -> {
                return String.format(", %s AS (SELECT baseRecord.* FROM %s baseRecord WHERE baseRecord.STATUS IN ('ACTIVE', 'PENDING'))", 
                    target, source);
            };

            PaginationQueryParams params = PaginationQueryParams.builder()
                .additionalFilterApplier(additionalFilter)
                .build();

            String result = params.getAdditionalFilterApplier().apply("BaseCTE", "FilteredCTE");
            assertThat(result).contains("FilteredCTE AS");
            assertThat(result).contains("FROM BaseCTE");
            assertThat(result).contains("STATUS IN ('ACTIVE', 'PENDING')");
        }

        @Test
        @DisplayName("Should execute query parameters setter correctly")
        void shouldExecuteQueryParametersSetterCorrectly() {
            Consumer<NativeQuery<Object[]>> parameterSetter = query -> {
                query.setParameter("businessUnit", "TEST_BU");
                query.setParameter("loginId", "testUser");
                query.setParameter("status", "ACTIVE");
            };

            PaginationQueryParams params = PaginationQueryParams.builder()
                .queryParametersSetter(parameterSetter)
                .build();

            // Verify the consumer can be executed without errors
            assertThat(params.getQueryParametersSetter()).isNotNull();
            // In a real scenario, this would set parameters on the query
            params.getQueryParametersSetter().accept(mockNativeQuery);
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("Should create complete pagination configuration for CH module")
        void shouldCreateCompletePaginationConfigurationForCHModule() {
            // Simulate CH module pagination configuration
            Map<String, String> chLoadOptions = new HashMap<>();
            chLoadOptions.put("skip", "0");
            chLoadOptions.put("take", "50");
            chLoadOptions.put("filter", "[[\"chSn\", \">\", \"1000\"], \"and\", [\"status\", \"=\", \"ACTIVE\"]]");
            chLoadOptions.put("sort", "[{\"selector\":\"chSn\",\"desc\":true}]");

            Map<String, Map<String, String>> chColumnMapping = new HashMap<>();
            Map<String, String> chSnColumn = new HashMap<>();
            chSnColumn.put("dbName", "CH_HEADER");
            chSnColumn.put("columnName1", "CHSN");
            chSnColumn.put("aliasName1", "chSn");
            chColumnMapping.put("chSn", chSnColumn);

            CteQueryResponseDTO chBaseCte = new CteQueryResponseDTO(
                "SELECT CHSN, CUSTOMER, STATUS, CREATED_DATE FROM CH_HEADER WHERE R_STATUS = 'A'", 
                "CHBaseCTE"
            );

            UnaryOperator<String> chFilterModifier = filter -> 
                filter.isEmpty() ? "1 = 1" : "(" + filter + ") AND BUSINESS_UNIT = :businessUnit";

            Consumer<NativeQuery<Object[]>> chParameterSetter = query -> {
                query.setParameter("businessUnit", "TEST_BU");
                query.setParameter("loginId", "testUser");
            };

            PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(mockQueryOptions)
                .loadOptions(chLoadOptions)
                .exportingData(false)
                .baseCte(chBaseCte)
                .defaultOrderByColumn("CHSN")
                .columnMapping(chColumnMapping)
                .filterClauseModifier(chFilterModifier)
                .exportRestrictionConfig("CH_HEADER", "PART_NUMBER", false)
                .queryParametersSetter(chParameterSetter)
                .build();

            // Verify complete configuration
            assertThat(params.getLoadOptions().get("take")).isEqualTo("50");
            assertThat(params.getBaseCte().getCteName()).isEqualTo("CHBaseCTE");
            assertThat(params.getDefaultOrderByColumn()).isEqualTo("CHSN");
            assertThat(params.getColumnMapping()).containsKey("chSn");
            assertThat(params.getExportRestrictionConfig()).isNotNull();
            assertThat(params.getExportRestrictionConfig().getPnSourceTable()).isEqualTo("CH_HEADER");
            assertThat(params.getFilterClauseModifier().apply("CHSN > 1000"))
                .contains("BUSINESS_UNIT = :businessUnit");
        }
    }
}