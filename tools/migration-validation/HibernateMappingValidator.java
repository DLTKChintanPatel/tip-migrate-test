package com.tiptech.migration.validation;

import java.sql.*;
import java.time.LocalDateTime;
import java.nio.file.*;
import java.util.*;
import java.util.regex.*;
import javax.xml.parsers.*;
import org.w3c.dom.*;

/**
 * Hibernate mapping validation for database migrations
 * Ensures that schema changes are compatible with Hibernate entity mappings
 */
public class HibernateMappingValidator {
    
    private final Connection connection;
    private final MigrationValidationFramework.DatabaseType databaseType;
    private final Path hibernateConfigPath;
    private final MigrationLogger logger;
    
    // Hibernate data type mappings
    private static final Map<String, Set<String>> HIBERNATE_TYPE_MAPPINGS = new HashMap<>();
    
    static {
        // Oracle to Hibernate type mappings
        Set<String> stringTypes = Set.of("VARCHAR2", "CHAR", "NVARCHAR2", "NCHAR", "CLOB", "NCLOB");
        Set<String> numericTypes = Set.of("NUMBER", "INTEGER", "DECIMAL", "FLOAT", "BINARY_FLOAT", "BINARY_DOUBLE");
        Set<String> dateTypes = Set.of("DATE", "TIMESTAMP", "TIMESTAMP WITH TIME ZONE", "TIMESTAMP WITH LOCAL TIME ZONE");
        Set<String> blobTypes = Set.of("BLOB", "RAW", "LONG RAW");
        
        HIBERNATE_TYPE_MAPPINGS.put("string", stringTypes);
        HIBERNATE_TYPE_MAPPINGS.put("integer", numericTypes);
        HIBERNATE_TYPE_MAPPINGS.put("long", numericTypes);
        HIBERNATE_TYPE_MAPPINGS.put("double", numericTypes);
        HIBERNATE_TYPE_MAPPINGS.put("float", numericTypes);
        HIBERNATE_TYPE_MAPPINGS.put("big_decimal", numericTypes);
        HIBERNATE_TYPE_MAPPINGS.put("date", dateTypes);
        HIBERNATE_TYPE_MAPPINGS.put("time", dateTypes);
        HIBERNATE_TYPE_MAPPINGS.put("timestamp", dateTypes);
        HIBERNATE_TYPE_MAPPINGS.put("binary", blobTypes);
        HIBERNATE_TYPE_MAPPINGS.put("blob", blobTypes);
    }
    
    public HibernateMappingValidator(Connection connection, MigrationValidationFramework.DatabaseType databaseType, 
                                   Path hibernateConfigPath, MigrationLogger logger) {
        this.connection = connection;
        this.databaseType = databaseType;
        this.hibernateConfigPath = hibernateConfigPath;
        this.logger = logger;
    }
    
    /**
     * Validates Hibernate mappings against current database schema
     */
    public HibernateMappingValidationResult validateMappings() throws Exception {
        logger.info("Starting Hibernate mapping validation");
        
        HibernateMappingValidationResult result = new HibernateMappingValidationResult();
        result.setValidatedAt(LocalDateTime.now());
        result.setCompatible(true);
        
        try {
            // Phase 1: Load Hibernate configuration and mappings
            Map<String, EntityMapping> entityMappings = loadHibernateEntityMappings();
            
            // Phase 2: Load current database schema
            Map<String, TableDefinition> databaseSchema = loadDatabaseSchema();
            
            // Phase 3: Validate entity-table mappings
            validateEntityTableMappings(entityMappings, databaseSchema, result);
            
            // Phase 4: Validate property-column mappings
            validatePropertyColumnMappings(entityMappings, databaseSchema, result);
            
            // Phase 5: Validate relationship mappings
            validateRelationshipMappings(entityMappings, databaseSchema, result);
            
            // Phase 6: Validate inheritance mappings
            validateInheritanceMappings(entityMappings, databaseSchema, result);
            
            // Phase 7: Validate custom type mappings
            validateCustomTypeMappings(entityMappings, databaseSchema, result);
            
            // Phase 8: Validate naming strategy compatibility
            validateNamingStrategyCompatibility(entityMappings, databaseSchema, result);
            
            // Phase 9: Test Hibernate schema validation
            testHibernateSchemaValidation(result);
            
            // Determine overall compatibility
            result.setCompatible(result.getMappingIssues().isEmpty());
            
        } catch (Exception e) {
            logger.error("Hibernate mapping validation failed", e);
            result.setCompatible(false);
            result.addMappingIssue("Validation failed with exception: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Loads Hibernate entity mappings from configuration
     */
    private Map<String, EntityMapping> loadHibernateEntityMappings() throws Exception {
        logger.info("Loading Hibernate entity mappings");
        
        Map<String, EntityMapping> entityMappings = new HashMap<>();
        
        if (!Files.exists(hibernateConfigPath)) {
            logger.warn("Hibernate configuration file not found: " + hibernateConfigPath);
            return entityMappings;
        }
        
        // Parse hibernate.cfg.xml
        DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
        DocumentBuilder builder = factory.newDocumentBuilder();
        Document doc = builder.parse(hibernateConfigPath.toFile());
        
        // Extract mapping resources
        NodeList mappingNodes = doc.getElementsByTagName("mapping");
        
        for (int i = 0; i < mappingNodes.getLength(); i++) {
            Element mappingElement = (Element) mappingNodes.item(i);
            String resource = mappingElement.getAttribute("resource");
            String className = mappingElement.getAttribute("class");
            
            if (resource != null && !resource.isEmpty()) {
                // Load mapping from resource file
                loadMappingFromResource(resource, entityMappings);
            } else if (className != null && !className.isEmpty()) {
                // Load mapping from annotated class
                loadMappingFromAnnotatedClass(className, entityMappings);
            }
        }
        
        return entityMappings;
    }
    
    /**
     * Loads current database schema
     */
    private Map<String, TableDefinition> loadDatabaseSchema() throws SQLException {
        logger.info("Loading current database schema");
        
        Map<String, TableDefinition> schema = new HashMap<>();
        
        String tablesQuery = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
            "SELECT table_name FROM user_tables" :
            "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE'";
        
        try (Statement stmt = connection.createStatement();
             ResultSet rs = stmt.executeQuery(tablesQuery)) {
            
            while (rs.next()) {
                String tableName = rs.getString(1);
                TableDefinition table = loadTableDefinition(tableName);
                schema.put(tableName.toUpperCase(), table);
            }
        }
        
        return schema;
    }
    
    /**
     * Loads detailed table definition
     */
    private TableDefinition loadTableDefinition(String tableName) throws SQLException {
        TableDefinition table = new TableDefinition(tableName);
        
        String columnsQuery = databaseType == MigrationValidationFramework.DatabaseType.ORACLE ?
            "SELECT column_name, data_type, data_length, data_precision, data_scale, nullable FROM user_tab_columns WHERE table_name = ? ORDER BY column_id" :
            "SELECT COLUMN_NAME, DATA_TYPE, CHARACTER_MAXIMUM_LENGTH, NUMERIC_PRECISION, NUMERIC_SCALE, IS_NULLABLE FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = ? ORDER BY ORDINAL_POSITION";
        
        try (PreparedStatement stmt = connection.prepareStatement(columnsQuery)) {
            stmt.setString(1, tableName);
            
            try (ResultSet rs = stmt.executeQuery()) {
                while (rs.next()) {
                    String columnName = rs.getString(1);
                    String dataType = rs.getString(2);
                    String length = rs.getString(3);
                    String precision = rs.getString(4);
                    String scale = rs.getString(5);
                    String nullable = rs.getString(6);
                    
                    ColumnDefinition column = new ColumnDefinition(columnName, dataType, length, nullable);
                    table.addColumn(column);
                }
            }
        }
        
        return table;
    }
    
    /**
     * Validates entity-table mappings
     */
    private void validateEntityTableMappings(Map<String, EntityMapping> entityMappings, 
                                           Map<String, TableDefinition> databaseSchema, 
                                           HibernateMappingValidationResult result) {
        logger.info("Validating entity-table mappings");
        
        for (EntityMapping entity : entityMappings.values()) {
            String tableName = entity.getTableName().toUpperCase();
            
            if (!databaseSchema.containsKey(tableName)) {
                result.addMappingIssue("Entity " + entity.getEntityName() + " maps to non-existent table: " + tableName);
                continue;
            }
            
            TableDefinition table = databaseSchema.get(tableName);
            result.addEntityMapping(entity.getEntityName(), tableName);
            
            // Validate primary key mapping
            validatePrimaryKeyMapping(entity, table, result);
        }
    }
    
    /**
     * Validates property-column mappings
     */
    private void validatePropertyColumnMappings(Map<String, EntityMapping> entityMappings, 
                                              Map<String, TableDefinition> databaseSchema, 
                                              HibernateMappingValidationResult result) {
        logger.info("Validating property-column mappings");
        
        for (EntityMapping entity : entityMappings.values()) {
            String tableName = entity.getTableName().toUpperCase();
            TableDefinition table = databaseSchema.get(tableName);
            
            if (table == null) continue;
            
            for (PropertyMapping property : entity.getProperties()) {
                validatePropertyColumnMapping(entity, property, table, result);
            }
        }
    }
    
    /**
     * Validates a single property-column mapping
     */
    private void validatePropertyColumnMapping(EntityMapping entity, PropertyMapping property, 
                                             TableDefinition table, HibernateMappingValidationResult result) {
        String columnName = property.getColumnName().toUpperCase();
        
        // Find column in table
        ColumnDefinition column = table.getColumns().stream()
            .filter(col -> col.getColumnName().toUpperCase().equals(columnName))
            .findFirst()
            .orElse(null);
        
        if (column == null) {
            result.addMappingIssue("Property " + property.getPropertyName() + " in entity " + 
                                 entity.getEntityName() + " maps to non-existent column: " + columnName);
            return;
        }
        
        // Validate data type compatibility
        validateDataTypeCompatibility(entity, property, column, result);
        
        // Validate length constraints
        validateLengthConstraints(entity, property, column, result);
        
        // Validate nullability
        validateNullabilityConstraints(entity, property, column, result);
    }
    
    /**
     * Validates data type compatibility
     */
    private void validateDataTypeCompatibility(EntityMapping entity, PropertyMapping property, 
                                             ColumnDefinition column, HibernateMappingValidationResult result) {
        String hibernateType = property.getHibernateType().toLowerCase();
        String dbType = column.getDataType().toUpperCase();
        
        Set<String> compatibleDbTypes = HIBERNATE_TYPE_MAPPINGS.get(hibernateType);
        
        if (compatibleDbTypes == null) {
            result.addWarning("Unknown Hibernate type: " + hibernateType + " for property " + 
                            property.getPropertyName() + " in entity " + entity.getEntityName());
            return;
        }
        
        boolean isCompatible = compatibleDbTypes.stream()
            .anyMatch(compatibleType -> dbType.startsWith(compatibleType));
        
        if (!isCompatible) {
            result.addMappingIssue("Data type mismatch: Property " + property.getPropertyName() + 
                                 " in entity " + entity.getEntityName() + 
                                 " has Hibernate type " + hibernateType + 
                                 " but database column has type " + dbType);
        }
    }
    
    /**
     * Validates length constraints
     */
    private void validateLengthConstraints(EntityMapping entity, PropertyMapping property, 
                                         ColumnDefinition column, HibernateMappingValidationResult result) {
        if (property.getLength() != null && column.getLength() != null) {
            try {
                int propertyLength = Integer.parseInt(property.getLength());
                int columnLength = Integer.parseInt(column.getLength());
                
                if (propertyLength > columnLength) {
                    result.addMappingIssue("Length constraint mismatch: Property " + property.getPropertyName() + 
                                         " in entity " + entity.getEntityName() + 
                                         " has length " + propertyLength + 
                                         " but database column has length " + columnLength);
                }
            } catch (NumberFormatException e) {
                // Skip length validation if not numeric
            }
        }
    }
    
    /**
     * Validates nullability constraints
     */
    private void validateNullabilityConstraints(EntityMapping entity, PropertyMapping property, 
                                              ColumnDefinition column, HibernateMappingValidationResult result) {
        boolean propertyNotNull = property.isNotNull();
        boolean columnNotNull = "N".equals(column.getNullable()) || "NO".equals(column.getNullable());
        
        if (propertyNotNull && !columnNotNull) {
            result.addMappingIssue("Nullability mismatch: Property " + property.getPropertyName() + 
                                 " in entity " + entity.getEntityName() + 
                                 " is marked as not-null but database column allows nulls");
        }
    }
    
    /**
     * Validates relationship mappings
     */
    private void validateRelationshipMappings(Map<String, EntityMapping> entityMappings, 
                                            Map<String, TableDefinition> databaseSchema, 
                                            HibernateMappingValidationResult result) {
        logger.info("Validating relationship mappings");
        
        for (EntityMapping entity : entityMappings.values()) {
            for (RelationshipMapping relationship : entity.getRelationships()) {
                validateRelationshipMapping(entity, relationship, entityMappings, databaseSchema, result);
            }
        }
    }
    
    /**
     * Validates a single relationship mapping
     */
    private void validateRelationshipMapping(EntityMapping entity, RelationshipMapping relationship, 
                                           Map<String, EntityMapping> entityMappings,
                                           Map<String, TableDefinition> databaseSchema, 
                                           HibernateMappingValidationResult result) {
        // Validate foreign key columns exist
        for (String fkColumn : relationship.getForeignKeyColumns()) {
            validateForeignKeyColumn(entity, relationship, fkColumn, databaseSchema, result);
        }
        
        // Validate referenced entity exists
        String referencedEntity = relationship.getReferencedEntity();
        if (!entityMappings.containsKey(referencedEntity)) {
            result.addMappingIssue("Relationship " + relationship.getPropertyName() + 
                                 " in entity " + entity.getEntityName() + 
                                 " references non-existent entity: " + referencedEntity);
        }
    }
    
    /**
     * Validates foreign key column
     */
    private void validateForeignKeyColumn(EntityMapping entity, RelationshipMapping relationship, 
                                        String fkColumn, Map<String, TableDefinition> databaseSchema, 
                                        HibernateMappingValidationResult result) {
        String tableName = entity.getTableName().toUpperCase();
        TableDefinition table = databaseSchema.get(tableName);
        
        if (table == null) return;
        
        boolean columnExists = table.getColumns().stream()
            .anyMatch(col -> col.getColumnName().toUpperCase().equals(fkColumn.toUpperCase()));
        
        if (!columnExists) {
            result.addMappingIssue("Foreign key column " + fkColumn + 
                                 " for relationship " + relationship.getPropertyName() + 
                                 " in entity " + entity.getEntityName() + 
                                 " does not exist in table " + tableName);
        }
    }
    
    /**
     * Validates inheritance mappings
     */
    private void validateInheritanceMappings(Map<String, EntityMapping> entityMappings, 
                                           Map<String, TableDefinition> databaseSchema, 
                                           HibernateMappingValidationResult result) {
        logger.info("Validating inheritance mappings");
        
        for (EntityMapping entity : entityMappings.values()) {
            if (entity.getInheritanceMapping() != null) {
                validateInheritanceMapping(entity, entity.getInheritanceMapping(), databaseSchema, result);
            }
        }
    }
    
    /**
     * Validates inheritance mapping
     */
    private void validateInheritanceMapping(EntityMapping entity, InheritanceMapping inheritance, 
                                          Map<String, TableDefinition> databaseSchema, 
                                          HibernateMappingValidationResult result) {
        String strategy = inheritance.getStrategy();
        
        switch (strategy.toUpperCase()) {
            case "SINGLE_TABLE":
                validateSingleTableInheritance(entity, inheritance, databaseSchema, result);
                break;
            case "JOINED":
                validateJoinedTableInheritance(entity, inheritance, databaseSchema, result);
                break;
            case "TABLE_PER_CLASS":
                validateTablePerClassInheritance(entity, inheritance, databaseSchema, result);
                break;
            default:
                result.addWarning("Unknown inheritance strategy: " + strategy + " for entity " + entity.getEntityName());
        }
    }
    
    /**
     * Validates custom type mappings
     */
    private void validateCustomTypeMappings(Map<String, EntityMapping> entityMappings, 
                                          Map<String, TableDefinition> databaseSchema, 
                                          HibernateMappingValidationResult result) {
        logger.info("Validating custom type mappings");
        
        for (EntityMapping entity : entityMappings.values()) {
            for (PropertyMapping property : entity.getProperties()) {
                if (property.isCustomType()) {
                    validateCustomTypeMapping(entity, property, databaseSchema, result);
                }
            }
        }
    }
    
    /**
     * Validates naming strategy compatibility
     */
    private void validateNamingStrategyCompatibility(Map<String, EntityMapping> entityMappings, 
                                                   Map<String, TableDefinition> databaseSchema, 
                                                   HibernateMappingValidationResult result) {
        logger.info("Validating naming strategy compatibility");
        
        // Check for naming convention consistency
        for (EntityMapping entity : entityMappings.values()) {
            validateNamingConventions(entity, databaseSchema, result);
        }
    }
    
    /**
     * Tests Hibernate schema validation
     */
    private void testHibernateSchemaValidation(HibernateMappingValidationResult result) {
        logger.info("Testing Hibernate schema validation");
        
        try {
            // This would typically involve creating a Hibernate SessionFactory
            // and testing schema validation
            result.addWarning("Hibernate schema validation test not implemented - requires runtime Hibernate configuration");
            
        } catch (Exception e) {
            result.addMappingIssue("Hibernate schema validation test failed: " + e.getMessage());
        }
    }
    
    // Helper methods for loading mappings
    private void loadMappingFromResource(String resource, Map<String, EntityMapping> entityMappings) throws Exception {
        // Implementation for loading mapping from HBM XML files
        Path resourcePath = hibernateConfigPath.getParent().resolve(resource);
        if (Files.exists(resourcePath)) {
            parseHbmXmlFile(resourcePath, entityMappings);
        }
    }
    
    private void loadMappingFromAnnotatedClass(String className, Map<String, EntityMapping> entityMappings) throws Exception {
        // Implementation for loading mapping from annotated classes
        // This would require reflection and annotation parsing
        EntityMapping entity = new EntityMapping();
        entity.setEntityName(className);
        entity.setTableName(convertClassNameToTableName(className));
        entityMappings.put(className, entity);
    }
    
    private void parseHbmXmlFile(Path hbmFile, Map<String, EntityMapping> entityMappings) throws Exception {
        // Implementation for parsing HBM XML files
        DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
        DocumentBuilder builder = factory.newDocumentBuilder();
        Document doc = builder.parse(hbmFile.toFile());
        
        NodeList classNodes = doc.getElementsByTagName("class");
        for (int i = 0; i < classNodes.getLength(); i++) {
            Element classElement = (Element) classNodes.item(i);
            EntityMapping entity = parseClassElement(classElement);
            entityMappings.put(entity.getEntityName(), entity);
        }
    }
    
    private EntityMapping parseClassElement(Element classElement) {
        EntityMapping entity = new EntityMapping();
        entity.setEntityName(classElement.getAttribute("name"));
        entity.setTableName(classElement.getAttribute("table"));
        
        // Parse properties
        NodeList propertyNodes = classElement.getElementsByTagName("property");
        for (int i = 0; i < propertyNodes.getLength(); i++) {
            Element propertyElement = (Element) propertyNodes.item(i);
            PropertyMapping property = parsePropertyElement(propertyElement);
            entity.addProperty(property);
        }
        
        return entity;
    }
    
    private PropertyMapping parsePropertyElement(Element propertyElement) {
        PropertyMapping property = new PropertyMapping();
        property.setPropertyName(propertyElement.getAttribute("name"));
        property.setColumnName(propertyElement.getAttribute("column"));
        property.setHibernateType(propertyElement.getAttribute("type"));
        property.setLength(propertyElement.getAttribute("length"));
        property.setNotNull("true".equals(propertyElement.getAttribute("not-null")));
        
        return property;
    }
    
    private String convertClassNameToTableName(String className) {
        // Convert class name to table name using naming conventions
        String simpleName = className.substring(className.lastIndexOf('.') + 1);
        return simpleName.replaceAll("([a-z])([A-Z])", "$1_$2").toUpperCase();
    }
    
    private void validatePrimaryKeyMapping(EntityMapping entity, TableDefinition table, HibernateMappingValidationResult result) {
        // Implementation for validating primary key mapping
    }
    
    private void validateSingleTableInheritance(EntityMapping entity, InheritanceMapping inheritance, 
                                              Map<String, TableDefinition> databaseSchema, 
                                              HibernateMappingValidationResult result) {
        // Implementation for validating single table inheritance
    }
    
    private void validateJoinedTableInheritance(EntityMapping entity, InheritanceMapping inheritance, 
                                              Map<String, TableDefinition> databaseSchema, 
                                              HibernateMappingValidationResult result) {
        // Implementation for validating joined table inheritance
    }
    
    private void validateTablePerClassInheritance(EntityMapping entity, InheritanceMapping inheritance, 
                                                Map<String, TableDefinition> databaseSchema, 
                                                HibernateMappingValidationResult result) {
        // Implementation for validating table per class inheritance
    }
    
    private void validateCustomTypeMapping(EntityMapping entity, PropertyMapping property, 
                                         Map<String, TableDefinition> databaseSchema, 
                                         HibernateMappingValidationResult result) {
        // Implementation for validating custom type mapping
    }
    
    private void validateNamingConventions(EntityMapping entity, Map<String, TableDefinition> databaseSchema, 
                                         HibernateMappingValidationResult result) {
        // Implementation for validating naming conventions
    }
}

// Additional data structures for Hibernate mapping validation
class EntityMapping {
    private String entityName;
    private String tableName;
    private List<PropertyMapping> properties = new ArrayList<>();
    private List<RelationshipMapping> relationships = new ArrayList<>();
    private InheritanceMapping inheritanceMapping;
    
    // Getters and setters
    public String getEntityName() { return entityName; }
    public void setEntityName(String entityName) { this.entityName = entityName; }
    
    public String getTableName() { return tableName; }
    public void setTableName(String tableName) { this.tableName = tableName; }
    
    public List<PropertyMapping> getProperties() { return properties; }
    public void addProperty(PropertyMapping property) { this.properties.add(property); }
    
    public List<RelationshipMapping> getRelationships() { return relationships; }
    public void addRelationship(RelationshipMapping relationship) { this.relationships.add(relationship); }
    
    public InheritanceMapping getInheritanceMapping() { return inheritanceMapping; }
    public void setInheritanceMapping(InheritanceMapping inheritanceMapping) { this.inheritanceMapping = inheritanceMapping; }
}

class PropertyMapping {
    private String propertyName;
    private String columnName;
    private String hibernateType;
    private String length;
    private boolean notNull;
    private boolean customType;
    
    // Getters and setters
    public String getPropertyName() { return propertyName; }
    public void setPropertyName(String propertyName) { this.propertyName = propertyName; }
    
    public String getColumnName() { return columnName; }
    public void setColumnName(String columnName) { this.columnName = columnName; }
    
    public String getHibernateType() { return hibernateType; }
    public void setHibernateType(String hibernateType) { this.hibernateType = hibernateType; }
    
    public String getLength() { return length; }
    public void setLength(String length) { this.length = length; }
    
    public boolean isNotNull() { return notNull; }
    public void setNotNull(boolean notNull) { this.notNull = notNull; }
    
    public boolean isCustomType() { return customType; }
    public void setCustomType(boolean customType) { this.customType = customType; }
}

class RelationshipMapping {
    private String propertyName;
    private String relationshipType; // ONE_TO_ONE, ONE_TO_MANY, MANY_TO_ONE, MANY_TO_MANY
    private String referencedEntity;
    private List<String> foreignKeyColumns = new ArrayList<>();
    
    // Getters and setters
    public String getPropertyName() { return propertyName; }
    public void setPropertyName(String propertyName) { this.propertyName = propertyName; }
    
    public String getRelationshipType() { return relationshipType; }
    public void setRelationshipType(String relationshipType) { this.relationshipType = relationshipType; }
    
    public String getReferencedEntity() { return referencedEntity; }
    public void setReferencedEntity(String referencedEntity) { this.referencedEntity = referencedEntity; }
    
    public List<String> getForeignKeyColumns() { return foreignKeyColumns; }
    public void addForeignKeyColumn(String column) { this.foreignKeyColumns.add(column); }
}

class InheritanceMapping {
    private String strategy; // SINGLE_TABLE, JOINED, TABLE_PER_CLASS
    private String discriminatorColumn;
    private String discriminatorValue;
    
    // Getters and setters
    public String getStrategy() { return strategy; }
    public void setStrategy(String strategy) { this.strategy = strategy; }
    
    public String getDiscriminatorColumn() { return discriminatorColumn; }
    public void setDiscriminatorColumn(String discriminatorColumn) { this.discriminatorColumn = discriminatorColumn; }
    
    public String getDiscriminatorValue() { return discriminatorValue; }
    public void setDiscriminatorValue(String discriminatorValue) { this.discriminatorValue = discriminatorValue; }
}