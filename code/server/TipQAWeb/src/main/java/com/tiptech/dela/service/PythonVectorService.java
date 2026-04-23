package com.tiptech.dela.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;

import java.io.BufferedReader;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

/**
 * Python Vector Service Bridge
 *
 * Handles vector operations by calling Python script that uses vectorlite.
 * This bypasses the Java/JNI crash issue on Windows.
 *
 * @author Ramesh
 * @version 1.0.0
 */
@Service
public class PythonVectorService {

    private static final Logger logger = LogManager.getLogger(PythonVectorService.class);
    private static final ObjectMapper objectMapper = new ObjectMapper();

    private String pythonExecutable;
    private String vectorServiceScript;
    private String databasePath;

    /**
     * Spring-injected database path from dela.properties (dela.sqlite.path).
     * Default matches the standard TIP installer path.
     * Override via environment variable: DELA_SQLITE_PATH=...
     */
    @Value("${dela.sqlite.path:C:/Program Files/TIP Technologies, Inc/TIPWEB/dela/dela.db}")
    private String springConfiguredDatabasePath;

    public PythonVectorService() {
        // Initialization deferred to @PostConstruct so Spring can inject @Value fields first
    }

    /**
     * Initialize after Spring has injected all @Value fields.
     * This ensures dela.sqlite.path from dela.properties is used as the database path.
     */
    @PostConstruct
    public void initialize() {
        // Auto-detect Python executable
        this.pythonExecutable = detectPythonExecutable();

        // Resolve vector service script path (try system prop, env, classpath, webapp, cwd)
        this.vectorServiceScript = resolveVectorServiceScript();

        // Set database path: system property overrides Spring-configured value
        // Priority: -Ddela.database.path JVM arg > dela.sqlite.path in dela.properties > default
        String sysPropOverride = System.getProperty("dela.database.path");
        this.databasePath = (sysPropOverride != null && !sysPropOverride.isBlank())
            ? sysPropOverride
            : springConfiguredDatabasePath;

        logger.info("Python Vector Service initialized");
        logger.info("Python executable: " + pythonExecutable);
        logger.info("Vector service script: " + vectorServiceScript);
        logger.info("Database path: " + databasePath);
    }

    /**
     * Detect Python executable on the system using multiple strategies.
     *
     * Priority order:
     * 1. JVM system property: -Ddela.python.executable=...
     * 2. Environment variable: DELA_PYTHON_EXECUTABLE=...
     * 3. Windows Python Launcher (py.exe) - most reliable on Windows
     * 4. Windows Registry scan (HKCU, then HKLM)
     * 5. Scan common Windows installation directories
     * 6. PATH-based detection (python3, python) - cross-platform fallback
     */
    private String detectPythonExecutable() {
        // 1) JVM system property override (highest priority)
        String sysProp = System.getProperty("dela.python.executable");
        if (sysProp != null && !sysProp.isBlank()) {
            logger.info("Using Python from system property 'dela.python.executable': " + sysProp);
            return sysProp;
        }

        // 2) Environment variable override
        String envVar = System.getenv("DELA_PYTHON_EXECUTABLE");
        if (envVar != null && !envVar.isBlank()) {
            logger.info("Using Python from DELA_PYTHON_EXECUTABLE environment variable: " + envVar);
            return envVar;
        }

        boolean isWindows = System.getProperty("os.name", "").toLowerCase().contains("win");

        if (isWindows) {
            // 3) Windows Python Launcher (py.exe)
            // Installed to C:\Windows\System32\ by Python for Windows installer.
            // Works for all installed Python versions without PATH changes.
            try {
                ProcessBuilder pb = new ProcessBuilder("py", "--version");
                pb.redirectErrorStream(true);
                Process process = pb.start();
                if (process.waitFor(5, TimeUnit.SECONDS) && process.exitValue() == 0) {
                    logger.info("Found Python via Windows Launcher (py.exe)");
                    return "py";
                }
            } catch (Exception e) {
                // py launcher not installed, try next strategy
            }

            // 4) Windows Registry scan
            String registryPath = detectPythonFromWindowsRegistry();
            if (registryPath != null) {
                logger.info("Found Python via Windows Registry: " + registryPath);
                return registryPath;
            }

            // 5) Scan common Windows installation directories
            String scannedPath = scanWindowsPythonInstallations();
            if (scannedPath != null) {
                logger.info("Found Python via installation directory scan: " + scannedPath);
                return scannedPath;
            }
        }

        // 6) PATH-based detection (works on all platforms when Python is in PATH)
        for (String candidate : new String[]{"py", "python3", "python"}) {
            try {
                ProcessBuilder pb = new ProcessBuilder(candidate, "--version");
                pb.redirectErrorStream(true);
                Process process = pb.start();
                if (process.waitFor(5, TimeUnit.SECONDS) && process.exitValue() == 0) {
                    logger.info("Found Python in PATH: " + candidate);
                    return candidate;
                }
            } catch (Exception e) {
                // Try next candidate
            }
        }

        logger.warn("Python not found. Install Python and add to PATH, or set DELA_PYTHON_EXECUTABLE environment variable.");
        return "python";
    }

    /**
     * Scan the Windows Registry for Python installations.
     * Checks HKCU (user), HKLM (system), and WOW6432Node (32-bit on 64-bit Windows).
     * Returns the path to python.exe for the highest installed version found.
     */
    private String detectPythonFromWindowsRegistry() {
        String[] registryRoots = {
            "HKEY_CURRENT_USER\\SOFTWARE\\Python\\PythonCore",
            "HKEY_LOCAL_MACHINE\\SOFTWARE\\Python\\PythonCore",
            "HKEY_LOCAL_MACHINE\\SOFTWARE\\WOW6432Node\\Python\\PythonCore"
        };

        for (String regRoot : registryRoots) {
            try {
                ProcessBuilder pb = new ProcessBuilder("reg", "query", regRoot);
                pb.redirectErrorStream(true);
                Process proc = pb.start();
                if (!proc.waitFor(5, TimeUnit.SECONDS)) { proc.destroyForcibly(); continue; }

                String output = new String(proc.getInputStream().readAllBytes());
                String[] lines = output.split("\\r?\\n");

                // Find the highest installed version number (e.g. "3.13" > "3.12")
                String bestVersion = null;
                for (String line : lines) {
                    String trimmed = line.trim();
                    if (trimmed.toLowerCase().startsWith(regRoot.toLowerCase())) {
                        String version = trimmed.substring(trimmed.lastIndexOf('\\') + 1).trim();
                        if (version.matches("\\d+\\.\\d+")) {
                            if (bestVersion == null || compareVersionStrings(version, bestVersion) > 0) {
                                bestVersion = version;
                            }
                        }
                    }
                }

                if (bestVersion == null) continue;

                // Query the InstallPath default value for the best version
                String installKey = regRoot + "\\" + bestVersion + "\\InstallPath";
                ProcessBuilder pb2 = new ProcessBuilder("reg", "query", installKey, "/ve");
                pb2.redirectErrorStream(true);
                Process proc2 = pb2.start();
                if (!proc2.waitFor(5, TimeUnit.SECONDS)) { proc2.destroyForcibly(); continue; }

                String output2 = new String(proc2.getInputStream().readAllBytes());
                for (String line : output2.split("\\r?\\n")) {
                    if (line.contains("REG_SZ") || line.contains("REG_EXPAND_SZ")) {
                        // Line format: "    (Default)    REG_SZ    C:\Python313\"
                        int typeIdx = line.indexOf("REG_EXPAND_SZ");
                        if (typeIdx == -1) typeIdx = line.indexOf("REG_SZ");
                        if (typeIdx == -1) continue;
                        String afterType = line.substring(typeIdx)
                            .replaceFirst("REG_EXPAND_SZ|REG_SZ", "").trim();
                        if (!afterType.isEmpty()) {
                            String pyExe = afterType.endsWith("\\")
                                ? afterType + "python.exe"
                                : afterType + "\\python.exe";
                            if (new File(pyExe).exists()) {
                                return pyExe.replace('\\', '/');
                            }
                        }
                    }
                }
            } catch (Exception e) {
                // Registry query failed, try next root
            }
        }
        return null;
    }

    /**
     * Scan common Windows Python installation directories.
     * Checks user-local paths (LOCALAPPDATA) first, then system-wide (PROGRAMFILES).
     * Returns the path to python.exe for the highest version found.
     */
    private String scanWindowsPythonInstallations() {
        List<File> searchDirs = new ArrayList<>();

        // User-local installations (default target for Python for Windows installer)
        String localAppData = System.getenv("LOCALAPPDATA");
        if (localAppData != null) {
            searchDirs.add(new File(localAppData + "\\Programs\\Python"));
        }

        // System-wide installations
        String programFiles = System.getenv("PROGRAMFILES");
        if (programFiles != null) {
            searchDirs.add(new File(programFiles + "\\Python"));
            for (String ver : new String[]{"313", "312", "311", "310", "39", "38"}) {
                searchDirs.add(new File(programFiles + "\\Python" + ver));
            }
        }

        // C:\ root-level installations (older convention)
        for (String ver : new String[]{"313", "312", "311", "310", "39", "38"}) {
            searchDirs.add(new File("C:\\Python" + ver));
        }

        for (File dir : searchDirs) {
            if (!dir.exists() || !dir.isDirectory()) continue;

            // Direct python.exe in this directory
            File pyExe = new File(dir, "python.exe");
            if (pyExe.exists()) {
                return pyExe.getAbsolutePath().replace('\\', '/');
            }

            // Subdirectories (e.g., LOCALAPPDATA\Programs\Python\Python313\)
            File[] subdirs = dir.listFiles(File::isDirectory);
            if (subdirs != null) {
                // Sort descending so latest version is tried first (Python313 > Python312)
                Arrays.sort(subdirs, (a, b) -> b.getName().compareToIgnoreCase(a.getName()));
                for (File subdir : subdirs) {
                    pyExe = new File(subdir, "python.exe");
                    if (pyExe.exists()) {
                        return pyExe.getAbsolutePath().replace('\\', '/');
                    }
                }
            }
        }
        return null;
    }

    /**
     * Compare version strings like "3.13" vs "3.12".
     * Returns positive if v1 > v2, negative if v1 < v2, 0 if equal.
     */
    private int compareVersionStrings(String v1, String v2) {
        String[] p1 = v1.split("\\.");
        String[] p2 = v2.split("\\.");
        for (int i = 0; i < Math.max(p1.length, p2.length); i++) {
            int n1 = i < p1.length ? Integer.parseInt(p1[i]) : 0;
            int n2 = i < p2.length ? Integer.parseInt(p2[i]) : 0;
            if (n1 != n2) return Integer.compare(n1, n2);
        }
        return 0;
    }

    /**
     * Resolve the path to vector_service.py using multiple strategies:
     * 1) System property 'vector.service.script'
     * 2) Environment variable 'VECTOR_SERVICE_SCRIPT'
     * 3) Classpath resource 'vector_service.py' (will extract to temp file)
     * 4) Current working directory
     * 5) Tomcat webapps locations (if running inside Tomcat)
     * Falls back to cwd + '/vector_service.py'.
     */
    private String resolveVectorServiceScript() {
        // 1) System property
        String prop = System.getProperty("vector.service.script");
        if (prop != null && !prop.isBlank()) {
            Path p = Paths.get(prop).toAbsolutePath().normalize();
            logger.info("Using vector service script from system property: " + p);
            return p.toString();
        }

        // 2) Environment variable
        String env = System.getenv("VECTOR_SERVICE_SCRIPT");
        if (env != null && !env.isBlank()) {
            Path p = Paths.get(env).toAbsolutePath().normalize();
            logger.info("Using vector service script from environment: " + p);
            return p.toString();
        }

        // 3) Classpath resource
        try (InputStream is = PythonVectorService.class.getClassLoader().getResourceAsStream("vector_service.py")) {
            if (is != null) {
                Path tmp = Files.createTempFile("vector_service", ".py");
                Files.copy(is, tmp, StandardCopyOption.REPLACE_EXISTING);
                tmp.toFile().deleteOnExit();
                logger.info("Extracted vector_service.py from classpath to temp file: " + tmp);
                return tmp.toAbsolutePath().toString();
            }
        } catch (IOException e) {
            logger.warn("Failed to extract vector_service.py from classpath", e);
        }

        // 4) Current working directory
        String cwdCandidate = Paths.get(System.getProperty("user.dir"), "vector_service.py").toAbsolutePath().toString();
        if (Files.exists(Paths.get(cwdCandidate))) {
            logger.info("Found vector_service.py in working directory: " + cwdCandidate);
            return cwdCandidate;
        }

        // 5) Tomcat common locations (catalina.base/webapps/...)
        String catalinaBase = System.getProperty("catalina.base");
        if (catalinaBase != null && !catalinaBase.isBlank()) {
            Path webappsTip = Paths.get(catalinaBase, "webapps", "TipQAWeb", "vector_service.py");
            if (Files.exists(webappsTip)) {
                logger.info("Found vector_service.py in catalina webapps/TipQAWeb: " + webappsTip);
                return webappsTip.toAbsolutePath().toString();
            }
            Path webappsRoot = Paths.get(catalinaBase, "webapps", "ROOT", "vector_service.py");
            if (Files.exists(webappsRoot)) {
                logger.info("Found vector_service.py in catalina webapps/ROOT: " + webappsRoot);
                return webappsRoot.toAbsolutePath().toString();
            }
            // Also check catalina.base/bin
            Path catalinaBin = Paths.get(catalinaBase, "bin", "vector_service.py");
            if (Files.exists(catalinaBin)) {
                logger.info("Found vector_service.py in catalina bin: " + catalinaBin);
                return catalinaBin.toAbsolutePath().toString();
            }
        }

        // 6) Last-resort: user.dir + vector_service.py (original behavior)
        String fallback = Paths.get(System.getProperty("user.dir"), "vector_service.py").toAbsolutePath().toString();
        logger.warn("vector_service.py not found via configured locations; falling back to: " + fallback + " (ensure file exists there or set system property 'vector.service.script')");
        return fallback;
    }

    /**
     * Initialize vector database and tables (legacy - for backward compatibility)
     * @deprecated Use initializeDatabaseWithDimension() instead
     */
    @Deprecated
    public boolean initializeDatabase() {
        // Default to 3072d for backward compatibility
        return initializeDatabaseWithDimension("dela_embeddings_3072d", 3072);
    }

    /**
     * Initialize vector database with dimension-specific table
     *
     * @param tableName Name of the table (e.g., "dela_embeddings_1024d")
     * @param dimension Embedding dimension (e.g., 1024, 1536, 3072)
     * @return true if successful, false otherwise
     */
    public boolean initializeDatabaseWithDimension(String tableName, int dimension) {
        try {
            logger.info("Initializing vector database via Python (table={}, dimension={})", tableName, dimension);

            ProcessBuilder pb = new ProcessBuilder(
                pythonExecutable,
                vectorServiceScript,
                "init",
                databasePath,
                tableName,
                String.valueOf(dimension)
            );

            JsonNode result = executePythonCommand(pb);

            if (result.get("success").asBoolean()) {
                logger.info("✓ Vector database initialized: " + result.get("message").asText());
                return true;
            } else {
                logger.error("✗ Failed to initialize database: " + result.get("error").asText());
                return false;
            }

        } catch (Exception e) {
            logger.error("Failed to initialize vector database", e);
            return false;
        }
    }

    /**
     * Insert embedding vector (legacy - for backward compatibility)
     * @deprecated Use insertEmbeddingWithDimension() instead
     */
    @Deprecated
    public long insertEmbedding(long rowid, List<Double> embedding) {
        // Default to 3072d table for backward compatibility
        return insertEmbeddingWithDimension(rowid, embedding, "dela_embeddings_3072d", 3072);
    }

    /**
     * Insert embedding vector into dimension-specific table
     *
     * @param rowid The rowid for this embedding
     * @param embedding List of embedding values (dimension must match)
     * @param tableName Target table (e.g., "dela_embeddings_1024d")
     * @param dimension Expected dimension (e.g., 1024, 1536, 3072)
     * @return The rowid of inserted embedding, or -1 on failure
     */
    public long insertEmbeddingWithDimension(long rowid, List<Double> embedding, String tableName, int dimension) {
        try {
            // Convert embedding to JSON string
            String embeddingJson = objectMapper.writeValueAsString(embedding);

            logger.info("Inserting embedding via Python (rowid={}, dims={}, table={}, expected={})",
                rowid, embedding.size(), tableName, dimension);

            // Use STDIN to pass large embedding data (avoids Windows command-line length limit)
            ProcessBuilder pb = new ProcessBuilder(
                pythonExecutable,
                vectorServiceScript,
                "insert",
                databasePath,
                String.valueOf(rowid),
                tableName,
                String.valueOf(dimension)
                // embedding data will be passed via STDIN
            );

            JsonNode result = executePythonCommandWithStdin(pb, embeddingJson);

            if (result.get("success").asBoolean()) {
                long insertedRowid = result.get("rowid").asLong();
                logger.info("✓ Embedding inserted successfully into {} (rowid={})", tableName, insertedRowid);
                return insertedRowid;
            } else {
                logger.error("✗ Failed to insert embedding into {}: {}", tableName, result.get("error").asText());
                return -1;
            }

        } catch (Exception e) {
            logger.error("Failed to insert embedding into " + tableName, e);
            return -1;
        }
    }

    /**
     * BATCH INSERT: Insert multiple embeddings in a SINGLE transaction
     *
     * PERFORMANCE: 20-50x faster than individual inserts because:
     * - Only ONE Python process spawn (vs 50+)
     * - Only ONE database connection (vs 50+)
     * - Only ONE commit (vs 50+)
     * - Minimal serialization overhead
     *
     * @param embeddingBatch List of (rowid, embedding) pairs to insert
     * @param tableName Target table (e.g., "dela_embeddings_3072d")
     * @param dimension Expected dimension (e.g., 3072)
     * @return Number of embeddings successfully inserted, or -1 on failure
     */
    public int batchInsertEmbeddings(List<Map.Entry<Long, List<Double>>> embeddingBatch, String tableName, int dimension) {
        try {
            logger.info("Batch inserting {} embeddings via Python (table={}, dimension={})",
                embeddingBatch.size(), tableName, dimension);

            // Build batch JSON: [{"rowid": 1, "embedding": [...]}, {"rowid": 2, "embedding": [...]}, ...]
            List<Map<String, Object>> batchData = new ArrayList<>();
            for (Map.Entry<Long, List<Double>> entry : embeddingBatch) {
                Map<String, Object> item = new HashMap<>();
                item.put("rowid", entry.getKey());
                item.put("embedding", entry.getValue());
                batchData.add(item);
            }

            String batchJson = objectMapper.writeValueAsString(batchData);
            logger.debug("Batch JSON size: {} bytes", batchJson.length());

            // Use STDIN to pass large batch data
            ProcessBuilder pb = new ProcessBuilder(
                pythonExecutable,
                vectorServiceScript,
                "batch_insert",
                databasePath,
                tableName,
                String.valueOf(dimension)
            );

            JsonNode result = executePythonCommandWithStdin(pb, batchJson);

            if (result.get("success").asBoolean()) {
                int count = result.get("count").asInt();
                logger.info("✓ Batch inserted {} embeddings into {} successfully", count, tableName);
                return count;
            } else {
                logger.error("✗ Failed to batch insert into {}: {}", tableName, result.get("error").asText());
                return -1;
            }

        } catch (Exception e) {
            logger.error("Failed to batch insert embeddings into " + tableName, e);
            return -1;
        }
    }

    /**
     * Search for similar vectors (legacy - for backward compatibility)
     * @deprecated Use searchVectorsWithDimension() instead
     */
    @Deprecated
    public List<Map<String, Object>> searchVectors(List<Double> queryEmbedding, int limit, double similarityThreshold) {
        // Default to 3072d table for backward compatibility
        return searchVectorsWithDimension(queryEmbedding, limit, similarityThreshold, "dela_embeddings_3072d", 3072);
    }

    /**
     * Search for similar vectors in dimension-specific table
     *
     * @param queryEmbedding Query vector (dimension must match table dimension)
     * @param limit Maximum number of results
     * @param similarityThreshold Minimum similarity score (0.0 to 1.0)
     * @param tableName Source table (e.g., "dela_embeddings_1024d")
     * @param dimension Expected dimension (e.g., 1024, 1536, 3072)
     * @return List of search results with rowid, distance, and similarity
     */
    public List<Map<String, Object>> searchVectorsWithDimension(List<Double> queryEmbedding, int limit,
                                                                  double similarityThreshold, String tableName,
                                                                  int dimension) {
        try {
            // Validate input
            if (queryEmbedding == null) {
                logger.error("Query embedding is null");
                return new ArrayList<>();
            }
            if (queryEmbedding.size() != dimension) {
                logger.error("Query embedding has wrong dimensions: expected {}, got {}", dimension, queryEmbedding.size());
                return new ArrayList<>();
            }

            // Convert query embedding to JSON string
            String queryJson = objectMapper.writeValueAsString(queryEmbedding);

            logger.info("Searching vectors via Python (table={}, dimension={}, limit={}, threshold={})",
                tableName, dimension, limit, similarityThreshold);
            logger.debug("Query embedding JSON length: {} chars, first 100 chars: {}",
                queryJson.length(), queryJson.substring(0, Math.min(100, queryJson.length())));

            // Use STDIN to pass large query data (avoids Windows command-line length limit)
            ProcessBuilder pb = new ProcessBuilder(
                pythonExecutable,
                vectorServiceScript,
                "search",
                databasePath,
                String.valueOf(limit),
                String.valueOf(similarityThreshold),
                tableName,
                String.valueOf(dimension)
                // query embedding will be passed via STDIN
            );

            JsonNode result = executePythonCommandWithStdin(pb, queryJson);

            if (result.get("success").asBoolean()) {
                int count = result.get("count").asInt();
                logger.info("✓ Search completed in {}: found {} results", tableName, count);

                List<Map<String, Object>> results = new ArrayList<>();
                JsonNode resultsArray = result.get("results");

                for (JsonNode resultNode : resultsArray) {
                    Map<String, Object> item = new HashMap<>();
                    item.put("rowid", resultNode.get("rowid").asLong());
                    item.put("distance", resultNode.get("distance").asDouble());
                    item.put("similarity", resultNode.get("similarity").asDouble());
                    results.add(item);
                }

                return results;
            } else {
                logger.error("✗ Search failed in {}: {}", tableName, result.get("error").asText());
                return new ArrayList<>();
            }

        } catch (Exception e) {
            logger.error("Failed to search vectors in " + tableName, e);
            return new ArrayList<>();
        }
    }

    /**
     * Get next available rowid
     */
    public long getNextRowid() {
        try {
            ProcessBuilder pb = new ProcessBuilder(
                pythonExecutable,
                vectorServiceScript,
                "next_rowid",
                databasePath
            );

            JsonNode result = executePythonCommand(pb);

            if (result.get("success").asBoolean()) {
                return result.get("next_rowid").asLong();
            } else {
                logger.error("Failed to get next rowid: " + result.get("error").asText());
                return 1; // Default to 1
            }

        } catch (Exception e) {
            logger.error("Failed to get next rowid", e);
            return 1;
        }
    }

    /**
     * Execute Python command and parse JSON result
     */
    private JsonNode executePythonCommand(ProcessBuilder pb) throws Exception {
        // DON'T redirect error stream - we want to capture stderr separately
        pb.redirectErrorStream(false);

        // Log full command for easier debugging
        try {
            logger.debug("Executing Python command: " + String.join(" ", pb.command()));
        } catch (Exception ignored) {
        }

        // Validate that the python script exists (most commands use script as second arg)
        try {
            if (pb.command().size() >= 2) {
                String scriptPathStr = pb.command().get(1);
                Path scriptPath = Paths.get(scriptPathStr);
                if (!Files.exists(scriptPath)) {
                    String msg = "Python script not found at: " + scriptPath.toAbsolutePath() + ".\n" +
                        "Please ensure 'vector_service.py' is present or set system property -Dvector.service.script=<path> or environment VARIABLE_SERVICE_SCRIPT.\n" +
                        "Common fixes:\n" +
                        " 1) Copy vector_service.py into Tomcat bin or webapps/TipQAWeb/ directory.\n" +
                        " 2) Start Tomcat with: set CATALINA_OPTS=%CATALINA_OPTS% -Dvector.service.script=\"C:\\Path\\to\\vector_service.py\"\n" +
                        " 3) Or set environment variable VECTOR_SERVICE_SCRIPT to the absolute path.\n" +
                        "Note: The application log will show the resolved script path at startup.";
                    logger.error(msg);
                    throw new RuntimeException("Python script not found: " + scriptPath.toAbsolutePath());
                }
            }
        } catch (RuntimeException re) {
            throw re;
        } catch (Exception ignored) {
            // If anything goes wrong while checking, continue and let the spawn fail with full output
        }

        Process process = pb.start();

        // Start threads to capture stdout and stderr in parallel
        StringBuilder stdoutBuilder = new StringBuilder();
        StringBuilder stderrBuilder = new StringBuilder();

        Thread stdoutThread = new Thread(() -> {
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()))) {
                String line;
                while ((line = reader.readLine()) != null) {
                    stdoutBuilder.append(line).append(System.lineSeparator());
                }
            } catch (IOException e) {
                logger.error("Error reading stdout", e);
            }
        });

        Thread stderrThread = new Thread(() -> {
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(process.getErrorStream()))) {
                String line;
                while ((line = reader.readLine()) != null) {
                    stderrBuilder.append(line).append(System.lineSeparator());
                }
            } catch (IOException e) {
                logger.error("Error reading stderr", e);
            }
        });

        stdoutThread.start();
        stderrThread.start();

        // Wait for process to complete (30 second timeout)
        if (!process.waitFor(30, TimeUnit.SECONDS)) {
            process.destroyForcibly();
            throw new RuntimeException("Python process timed out");
        }

        // Wait for output threads to complete
        stdoutThread.join(1000);
        stderrThread.join(1000);

        int exitCode = process.exitValue();
        String stdout = stdoutBuilder.toString().trim();
        String stderr = stderrBuilder.toString().trim();

        // Log stderr if present (debug messages from Python)
        if (!stderr.isEmpty()) {
            logger.info("Python stderr: " + stderr);
        }

        if (exitCode != 0) {
            String errorMsg = "Python process failed with exit code " + exitCode;
            if (!stdout.isEmpty()) errorMsg += "\nStdout: " + stdout;
            if (!stderr.isEmpty()) errorMsg += "\nStderr: " + stderr;
            throw new RuntimeException(errorMsg);
        }

        if (stdout.isEmpty()) {
            throw new RuntimeException("Python process produced no output. Stderr: " + stderr);
        }

        // Parse JSON output from stdout only
        logger.debug("Python output: " + stdout);

        return objectMapper.readTree(stdout);
    }

    /**
     * Execute Python command with data passed via STDIN (avoids Windows command-line length limit)
     */
    private JsonNode executePythonCommandWithStdin(ProcessBuilder pb, String stdinData) throws Exception {
        // DON'T redirect error stream - we want to capture stderr separately
        pb.redirectErrorStream(false);

        // Log full command for easier debugging
        try {
            logger.info("Executing Python command with STDIN: " + String.join(" ", pb.command()));
            logger.debug("STDIN data length: " + stdinData.length() + " bytes");
        } catch (Exception ignored) {
        }

        // Validate that the python script exists
        try {
            if (pb.command().size() >= 2) {
                String scriptPathStr = pb.command().get(1);
                Path scriptPath = Paths.get(scriptPathStr);
                if (!Files.exists(scriptPath)) {
                    String msg = "Python script not found at: " + scriptPath.toAbsolutePath();
                    logger.error(msg);
                    throw new RuntimeException("Python script not found: " + scriptPath.toAbsolutePath());
                }
            }
        } catch (RuntimeException re) {
            throw re;
        } catch (Exception ignored) {
        }

        Process process = pb.start();

        // Start threads to capture stdout and stderr in parallel
        StringBuilder stdoutBuilder = new StringBuilder();
        StringBuilder stderrBuilder = new StringBuilder();

        Thread stdoutThread = new Thread(() -> {
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()))) {
                String line;
                while ((line = reader.readLine()) != null) {
                    stdoutBuilder.append(line).append(System.lineSeparator());
                }
            } catch (IOException e) {
                logger.error("Error reading stdout", e);
            }
        });

        Thread stderrThread = new Thread(() -> {
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(process.getErrorStream()))) {
                String line;
                while ((line = reader.readLine()) != null) {
                    stderrBuilder.append(line).append(System.lineSeparator());
                }
            } catch (IOException e) {
                logger.error("Error reading stderr", e);
            }
        });

        stdoutThread.start();
        stderrThread.start();

        // Write data to STDIN in a separate thread to avoid deadlock
        Thread stdinThread = new Thread(() -> {
            try {
                process.getOutputStream().write(stdinData.getBytes("UTF-8"));
                process.getOutputStream().flush();
                process.getOutputStream().close();
                logger.debug("Successfully wrote {} bytes to Python STDIN", stdinData.length());
            } catch (Exception e) {
                logger.error("Failed to write to Python process STDIN", e);
            }
        });

        stdinThread.start();

        // Wait for stdin thread to complete (should be fast)
        stdinThread.join(5000);

        // Wait for process to complete (30 second timeout)
        if (!process.waitFor(30, TimeUnit.SECONDS)) {
            process.destroyForcibly();
            throw new RuntimeException("Python process timed out");
        }

        // Wait for output threads to complete
        stdoutThread.join(1000);
        stderrThread.join(1000);

        int exitCode = process.exitValue();
        String stdout = stdoutBuilder.toString().trim();
        String stderr = stderrBuilder.toString().trim();

        // Log stderr if present
        if (!stderr.isEmpty()) {
            logger.warn("Python stderr: " + stderr);
        }

        if (exitCode != 0) {
            String errorMsg = "Python process failed with exit code " + exitCode;
            if (!stdout.isEmpty()) errorMsg += "\nStdout: " + stdout;
            if (!stderr.isEmpty()) errorMsg += "\nStderr: " + stderr;
            throw new RuntimeException(errorMsg);
        }

        if (stdout.isEmpty()) {
            throw new RuntimeException("Python process produced no output. Stderr: " + stderr);
        }

        // Parse JSON output
        logger.debug("Python output: " + stdout);

        return objectMapper.readTree(stdout);
    }

    // ========================================
    // Multi-Table Sharding Support Methods
    // ========================================

    /**
     * Create a new sharded vector table
     *
     * @param tableName Custom table name for this shard (e.g., "dela_embeddings_3072d_BU001_S001")
     * @param dimension Embedding dimension (1024, 1536, 3072)
     * @param maxElements Maximum capacity for this shard (typically 100,000)
     * @return true if shard created successfully
     */
    public boolean createShardedTable(String tableName, int dimension, int maxElements) {
        try {
            logger.info("Creating sharded table via Python: table={}, dimension={}, max_elements={}",
                tableName, dimension, maxElements);

            ProcessBuilder pb = new ProcessBuilder(
                pythonExecutable,
                vectorServiceScript,
                "create_shard",
                databasePath,
                tableName,
                String.valueOf(dimension),
                String.valueOf(maxElements)
            );

            JsonNode result = executePythonCommand(pb);

            boolean success = result.has("success") && result.get("success").asBoolean();

            if (success) {
                logger.info("✓ Shard table created: {}", tableName);
            } else {
                String error = result.has("error") ? result.get("error").asText() : "Unknown error";
                logger.error("✗ Failed to create shard table {}: {}", tableName, error);
            }

            return success;

        } catch (Exception e) {
            logger.error("Failed to create shard table {}: {}", tableName, e.getMessage(), e);
            return false;
        }
    }

    /**
     * Get index file path for a shard
     *
     * @param tableName Table name
     * @param dimension Dimension
     * @return Path to .hnsw index file
     */
    public String getIndexFilePath(String tableName, int dimension) {
        // Extract directory from database path
        String dbDir = databasePath.substring(0, databasePath.lastIndexOf('/'));
        return dbDir + "/" + tableName + ".hnsw";
    }

    /**
     * Insert embedding into specific shard table
     *
     * @param tableName Shard table name
     * @param rowid Row ID (chunk ID)
     * @param embedding Embedding vector
     * @param dimension Dimension
     * @return rowid if successful, -1 if failed
     */
    public long insertEmbeddingIntoShard(String tableName, long rowid, List<Double> embedding, int dimension) {
        try {
            String embeddingJson = objectMapper.writeValueAsString(embedding);

            logger.debug("Inserting embedding into shard: table={}, rowid={}, dim={}",
                tableName, rowid, dimension);

            // Pass "--stdin" to avoid Windows 32K command-line length limit for large embedding JSON
            ProcessBuilder pb = new ProcessBuilder(
                pythonExecutable,
                vectorServiceScript,
                "insert_into_shard",
                databasePath,
                tableName,
                String.valueOf(rowid),
                "--stdin",
                String.valueOf(dimension)
            );

            JsonNode result = executePythonCommandWithStdin(pb, embeddingJson);

            if (result.has("success") && result.get("success").asBoolean()) {
                return result.has("rowid") ? result.get("rowid").asLong() : rowid;
            } else {
                String error = result.has("error") ? result.get("error").asText() : "Unknown error";
                logger.error("Failed to insert into shard {}: {}", tableName, error);
                return -1;
            }

        } catch (Exception e) {
            logger.error("Error inserting embedding into shard {}: {}", tableName, e.getMessage());
            return -1;
        }
    }

    /**
     * Batch insert embeddings into specific shard
     *
     * @param tableName Shard table name
     * @param embeddingBatch List of rowid-embedding pairs
     * @param dimension Dimension
     * @return Number of successfully inserted embeddings
     */
    public int batchInsertIntoShard(String tableName, List<Map.Entry<Long, List<Double>>> embeddingBatch, int dimension) {
        try {
            logger.info("Batch inserting {} embeddings into shard: table={}, dimension={}",
                embeddingBatch.size(), tableName, dimension);

            // Build batch JSON
            StringBuilder jsonBuilder = new StringBuilder("[");
            for (int i = 0; i < embeddingBatch.size(); i++) {
                Map.Entry<Long, List<Double>> entry = embeddingBatch.get(i);
                if (i > 0) jsonBuilder.append(",");
                jsonBuilder.append("{\"rowid\":").append(entry.getKey()).append(",\"embedding\":");
                jsonBuilder.append(objectMapper.writeValueAsString(entry.getValue()));
                jsonBuilder.append("}");
            }
            jsonBuilder.append("]");

            String jsonData = jsonBuilder.toString();
            int jsonDataLength = jsonData.length();

            logger.debug("Batch JSON size: {} bytes ({} KB)", jsonDataLength, jsonDataLength / 1024);

            // Use STDIN to avoid Windows command-line length limit (32K characters)
            // Pass "--stdin" as placeholder to tell Python to read from stdin
            ProcessBuilder pb = new ProcessBuilder(
                pythonExecutable,
                vectorServiceScript,
                "batch_insert_into_shard",
                databasePath,
                tableName,
                "--stdin",  // Signals Python to read JSON from stdin
                String.valueOf(dimension)
            );

            // Pass JSON data via stdin to avoid command-line length limit
            JsonNode result = executePythonCommandWithStdin(pb, jsonData);

            if (result.has("success") && result.get("success").asBoolean()) {
                int count = result.has("count") ? result.get("count").asInt() : embeddingBatch.size();
                logger.info("✓ Batch inserted {} vectors into shard {}", count, tableName);
                return count;
            } else {
                String error = result.has("error") ? result.get("error").asText() : "Unknown error";
                logger.error("Failed batch insert into shard {}: {}", tableName, error);
                return 0;
            }

        } catch (Exception e) {
            logger.error("Error batch inserting into shard {}: {}", tableName, e.getMessage(), e);
            return 0;
        }
    }

    /**
     * Search vectors in specific shard table
     *
     * @param queryEmbedding Query vector
     * @param tableName Shard table name
     * @param limit Number of results
     * @param similarityThreshold Minimum similarity (0.0 to 1.0)
     * @param dimension Dimension
     * @return List of search results with rowid and similarity
     */
    public List<Map<String, Object>> searchVectorsInShard(List<Double> queryEmbedding, String tableName,
                                                           int limit, double similarityThreshold, int dimension) {
        try {
            logger.debug("Searching shard: table={}, limit={}, threshold={}, dim={}",
                tableName, limit, similarityThreshold, dimension);

            String embeddingJson = objectMapper.writeValueAsString(queryEmbedding);

            // Pass "--stdin" to avoid Windows 32K command-line length limit for large query embedding JSON
            ProcessBuilder pb = new ProcessBuilder(
                pythonExecutable,
                vectorServiceScript,
                "search_in_shard",
                databasePath,
                tableName,
                "--stdin",
                String.valueOf(limit),
                String.valueOf(similarityThreshold),
                String.valueOf(dimension)
            );

            JsonNode result = executePythonCommandWithStdin(pb, embeddingJson);

            if (result.has("success") && result.get("success").asBoolean() && result.has("results")) {
                JsonNode resultsNode = result.get("results");
                List<Map<String, Object>> results = new ArrayList<>();

                if (resultsNode.isArray()) {
                    for (JsonNode node : resultsNode) {
                        Map<String, Object> resultMap = new HashMap<>();
                        resultMap.put("rowid", node.get("rowid").asLong());
                        resultMap.put("distance", node.get("distance").asDouble());
                        resultMap.put("similarity", node.get("similarity").asDouble());
                        results.add(resultMap);
                    }
                }

                logger.debug("Found {} results in shard {}", results.size(), tableName);
                return results;

            } else {
                String error = result.has("error") ? result.get("error").asText() : "Unknown error";
                logger.warn("Search failed in shard {}: {}", tableName, error);
                return new ArrayList<>();
            }

        } catch (Exception e) {
            logger.error("Error searching shard {}: {}", tableName, e.getMessage());
            return new ArrayList<>();
        }
    }

    /**
     * Check if Python and vector service are available
     */
    public boolean isAvailable() {
        try {
            // Check if Python executable exists
            ProcessBuilder pb = new ProcessBuilder(pythonExecutable, "--version");
            Process process = pb.start();
            if (!process.waitFor(5, TimeUnit.SECONDS) || process.exitValue() != 0) {
                logger.error("Python executable not available: " + pythonExecutable);
                return false;
            }

            // Check if vector service script exists
            Path scriptPath = Paths.get(vectorServiceScript);
            if (!Files.exists(scriptPath)) {
                logger.error("Vector service script not found: " + vectorServiceScript);
                return false;
            }

            logger.info("Python vector service is available");
            return true;

        } catch (Exception e) {
            logger.error("Error checking Python vector service availability", e);
            return false;
        }
    }

    // Getters and setters
    public void setPythonExecutable(String pythonExecutable) {
        this.pythonExecutable = pythonExecutable;
    }

    public void setVectorServiceScript(String vectorServiceScript) {
        this.vectorServiceScript = vectorServiceScript;
    }

    public void setDatabasePath(String databasePath) {
        this.databasePath = databasePath;
    }
}
