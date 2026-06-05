package com.tiptech.tipqadatamodel.dto;

import org.hibernate.query.NativeQuery;

import java.util.List;
import java.util.Map;
import java.util.function.BinaryOperator;
import java.util.function.Consumer;
import java.util.function.UnaryOperator;

/**
 * Parameter class to encapsulate all arguments for PaginationUtilDAO#executePaginationQuery method.
 * This class provides a cleaner interface and reduces method signature complexity.
 */
public class PaginationQueryParams {
    
    private QueryOptionsDTO qOptions;
    private Map<String, String> loadOptions;
    private Boolean exportingData;
    private CteQueryResponseDTO baseCte;
    private String defaultOrderByColumn;
    private boolean orderAscendingByDefault;
    private String tiebreakerOrderByColumn;
    private List<String> tiebreakerOrderByColumns;
    private Map<String, Map<String, String>> columnMapping;
    private UnaryOperator<String> filterClauseModifier;
    private UnaryOperator<String> sortClauseModifier;
    private ExportRestrictionConfig exportRestrictionConfig;
    private BinaryOperator<String> additionalFilterApplier;
    private Consumer<NativeQuery<Object[]>> queryParametersSetter;
    boolean skipQoptionsCriteria;
    private boolean splitCountQuery;
    private CteQueryResponseDTO countBaseCte;
    private List<String> countBaseCteUnsafeFor;
    private boolean deferredJoin;
    private String deferredJoinPkColumn;
    private String deferredJoinKeyColumn;

    /**
     * Configuration class for export restriction parameters
     */
    public static class ExportRestrictionConfig {
        private String pnSourceTable;
        private String pnColumn;
        private boolean useOrigBu;

        public ExportRestrictionConfig(String pnSourceTable, String pnColumn, boolean useOrigBu) {
            this.pnSourceTable = pnSourceTable;
            this.pnColumn = pnColumn;
            this.useOrigBu = useOrigBu;
        }

        public String getPnSourceTable() {
            return pnSourceTable;
        }

        public void setPnSourceTable(String pnSourceTable) {
            this.pnSourceTable = pnSourceTable;
        }

        public String getPnColumn() {
            return pnColumn;
        }

        public void setPnColumn(String pnColumn) {
            this.pnColumn = pnColumn;
        }

        public boolean isUseOrigBu() {
            return useOrigBu;
        }

        public void setUseOrigBu(boolean useOrigBu) {
            this.useOrigBu = useOrigBu;
        }
    }

    // Builder pattern for easier object construction
    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private PaginationQueryParams params = new PaginationQueryParams();

        public Builder qOptions(QueryOptionsDTO qOptions) {
            params.qOptions = qOptions;
            return this;
        }

        public Builder loadOptions(Map<String, String> loadOptions) {
            params.loadOptions = loadOptions;
            return this;
        }

        public Builder exportingData(Boolean exportingData) {
            params.exportingData = exportingData;
            return this;
        }

        public Builder baseCte(CteQueryResponseDTO baseCte) {
            params.baseCte = baseCte;
            return this;
        }

        public Builder defaultOrderByColumn(String defaultOrderByColumn) {
            params.defaultOrderByColumn = defaultOrderByColumn;
            return this;
        }

        public Builder orderAscendingByDefault(boolean orderAscendingByDefault) {
            params.orderAscendingByDefault = orderAscendingByDefault;
            return this;
        }

        public Builder tiebreakerOrderByColumn(String tiebreakerOrderByColumn) {
            params.tiebreakerOrderByColumn = tiebreakerOrderByColumn;
            return this;
        }

        public Builder tiebreakerOrderByColumns(List<String> tiebreakerOrderByColumns) {
            params.tiebreakerOrderByColumns = tiebreakerOrderByColumns;
            return this;
        }

        public Builder columnMapping(Map<String, Map<String, String>> columnMapping) {
            params.columnMapping = columnMapping;
            return this;
        }

        public Builder filterClauseModifier(UnaryOperator<String> filterClauseModifier) {
            params.filterClauseModifier = filterClauseModifier;
            return this;
        }

        public Builder sortClauseModifier(UnaryOperator<String> sortClauseModifier) {
            params.sortClauseModifier = sortClauseModifier;
            return this;
        }

        public Builder exportRestrictionConfig(String pnSourceTable, String pnColumn, boolean useOrigBu) {
            params.exportRestrictionConfig = new ExportRestrictionConfig(pnSourceTable, pnColumn, useOrigBu);
            return this;
        }

        public Builder additionalFilterApplier(BinaryOperator<String> additionalFilterApplier) {
            params.additionalFilterApplier = additionalFilterApplier;
            return this;
        }

        public Builder queryParametersSetter(Consumer<NativeQuery<Object[]>> queryParametersSetter) {
            params.queryParametersSetter = queryParametersSetter;
            return this;
        }
        public Builder skipQoptionsCriteria(boolean skipQoptionsCriteria) {
            params.skipQoptionsCriteria = skipQoptionsCriteria;
            return this;
        }

        public Builder splitCountQuery(boolean splitCountQuery) {
            params.splitCountQuery = splitCountQuery;
            return this;
        }

        public Builder countBaseCte(CteQueryResponseDTO countBaseCte) {
            params.countBaseCte = countBaseCte;
            return this;
        }

        public Builder countBaseCteUnsafeFor(List<String> countBaseCteUnsafeFor) {
            params.countBaseCteUnsafeFor = countBaseCteUnsafeFor;
            return this;
        }

        public Builder deferredJoin(boolean deferredJoin) {
            params.deferredJoin = deferredJoin;
            return this;
        }

        public Builder deferredJoinPkColumn(String deferredJoinPkColumn) {
            params.deferredJoinPkColumn = deferredJoinPkColumn;
            return this;
        }

        public Builder deferredJoinKeyColumn(String deferredJoinKeyColumn) {
            params.deferredJoinKeyColumn = deferredJoinKeyColumn;
            return this;
        }

        public PaginationQueryParams build() {
            return params;
        }
    }

    // Getters and Setters
    public QueryOptionsDTO getqOptions() {
        return qOptions;
    }

    public void setqOptions(QueryOptionsDTO qOptions) {
        this.qOptions = qOptions;
    }

    public Map<String, String> getLoadOptions() {
        return loadOptions;
    }

    public void setLoadOptions(Map<String, String> loadOptions) {
        this.loadOptions = loadOptions;
    }

    public Boolean getExportingData() {
        return exportingData;
    }

    public void setExportingData(Boolean exportingData) {
        this.exportingData = exportingData;
    }

    public CteQueryResponseDTO getBaseCte() {
        return baseCte;
    }

    public void setBaseCte(CteQueryResponseDTO baseCte) {
        this.baseCte = baseCte;
    }

    public String getDefaultOrderByColumn() {
        return defaultOrderByColumn;
    }

    public void setDefaultOrderByColumn(String defaultOrderByColumn) {
        this.defaultOrderByColumn = defaultOrderByColumn;
    }

    public boolean isOrderAscendingByDefault() {
        return orderAscendingByDefault;
    }

    public void setOrderAscendingByDefault(boolean orderAscendingByDefault) {
        this.orderAscendingByDefault = orderAscendingByDefault;
    }

    public String getTiebreakerOrderByColumn() {
        return tiebreakerOrderByColumn;
    }

    public void setTiebreakerOrderByColumn(String tiebreakerOrderByColumn) {
        this.tiebreakerOrderByColumn = tiebreakerOrderByColumn;
    }

    public List<String> getTiebreakerOrderByColumns() {
        return tiebreakerOrderByColumns;
    }

    public void setTiebreakerOrderByColumns(List<String> tiebreakerOrderByColumns) {
        this.tiebreakerOrderByColumns = tiebreakerOrderByColumns;
    }

    public Map<String, Map<String, String>> getColumnMapping() {
        return columnMapping;
    }

    public void setColumnMapping(Map<String, Map<String, String>> columnMapping) {
        this.columnMapping = columnMapping;
    }

    public UnaryOperator<String> getFilterClauseModifier() {
        return filterClauseModifier;
    }

    public void setFilterClauseModifier(UnaryOperator<String> filterClauseModifier) {
        this.filterClauseModifier = filterClauseModifier;
    }

    public UnaryOperator<String> getSortClauseModifier() {
        return sortClauseModifier;
    }

    public void setSortClauseModifier(UnaryOperator<String> sortClauseModifier) {
        this.sortClauseModifier = sortClauseModifier;
    }

    public ExportRestrictionConfig getExportRestrictionConfig() {
        return exportRestrictionConfig;
    }

    public void setExportRestrictionConfig(ExportRestrictionConfig exportRestrictionConfig) {
        this.exportRestrictionConfig = exportRestrictionConfig;
    }

    public BinaryOperator<String> getAdditionalFilterApplier() {
        return additionalFilterApplier;
    }

    public void setAdditionalFilterApplier(BinaryOperator<String> additionalFilterApplier) {
        this.additionalFilterApplier = additionalFilterApplier;
    }

    public Consumer<NativeQuery<Object[]>> getQueryParametersSetter() {
        return queryParametersSetter;
    }

    public void setQueryParametersSetter(Consumer<NativeQuery<Object[]>> queryParametersSetter) {
        this.queryParametersSetter = queryParametersSetter;
    }

    public boolean isSkipQoptionsCriteria() {
        return skipQoptionsCriteria;
    }

    public void setSkipQoptionsCriteria(boolean skipQoptionsCriteria) {
        this.skipQoptionsCriteria = skipQoptionsCriteria;
    }

    public boolean isSplitCountQuery() {
        return splitCountQuery;
    }

    public void setSplitCountQuery(boolean splitCountQuery) {
        this.splitCountQuery = splitCountQuery;
    }

    public CteQueryResponseDTO getCountBaseCte() {
        return countBaseCte;
    }

    public void setCountBaseCte(CteQueryResponseDTO countBaseCte) {
        this.countBaseCte = countBaseCte;
    }

    public List<String> getCountBaseCteUnsafeFor() {
        return countBaseCteUnsafeFor;
    }

    public void setCountBaseCteUnsafeFor(List<String> countBaseCteUnsafeFor) {
        this.countBaseCteUnsafeFor = countBaseCteUnsafeFor;
    }

    public boolean isDeferredJoin() {
        return deferredJoin;
    }

    public void setDeferredJoin(boolean deferredJoin) {
        this.deferredJoin = deferredJoin;
    }

    public String getDeferredJoinPkColumn() {
        return deferredJoinPkColumn;
    }

    public void setDeferredJoinPkColumn(String deferredJoinPkColumn) {
        this.deferredJoinPkColumn = deferredJoinPkColumn;
    }

    public String getDeferredJoinKeyColumn() {
        return deferredJoinKeyColumn;
    }

    public void setDeferredJoinKeyColumn(String deferredJoinKeyColumn) {
        this.deferredJoinKeyColumn = deferredJoinKeyColumn;
    }
}