import { Injectable } from '@angular/core';

export interface LruCacheOptions<V> {
    maxEntries?: number;
    /** When false (or maxEntries <= 0) the cache is pass-through: get() misses, set() is a no-op. */
    enabled?: boolean;
    /** Fires for every entry the cache drops (evict / replace / delete / clear) — for resource cleanup. */
    onEvict?: (value: V, key: string) => void;
}

/** Generic LRU cache. Insertion order = recency; a get() bumps the entry to most-recent. */
export class LruCache<V> {

    private readonly map = new Map<string, V>();
    private readonly maxEntries: number;
    private readonly enabled: boolean;
    private readonly onEvict?: (value: V, key: string) => void;

    constructor(options: LruCacheOptions<V> = {}) {
        this.maxEntries = options.maxEntries ?? 5;
        this.enabled = (options.enabled ?? true) && this.maxEntries > 0;
        this.onEvict = options.onEvict;
    }

    get isEnabled(): boolean {
        return this.enabled;
    }

    get size(): number {
        return this.map.size;
    }

    has(key: string): boolean {
        return this.enabled && !!key && this.map.has(key);
    }

    get(key: string): V | undefined {
        if (!this.enabled || !key) return undefined;
        const hit = this.map.get(key);
        if (hit !== undefined) {
            this.map.delete(key);
            this.map.set(key, hit);
        }
        return hit;
    }

    set(key: string, value: V): void {
        if (!key) return;
        if (!this.enabled) { this.onEvict?.(value, key); return; }
        const existing = this.map.get(key);
        if (existing !== undefined && existing !== value) {
            this.onEvict?.(existing, key);
        }
        this.map.delete(key);
        this.map.set(key, value);
        this.evictIfNeeded();
    }

    delete(key: string): void {
        const hit = this.map.get(key);
        if (hit !== undefined) {
            this.onEvict?.(hit, key);
            this.map.delete(key);
        }
    }

    clear(): void {
        this.map.forEach((value, key) => this.onEvict?.(value, key));
        this.map.clear();
    }

    private evictIfNeeded(): void {
        while (this.map.size > this.maxEntries) {
            const oldestKey = this.map.keys().next().value as string;
            const evicted = this.map.get(oldestKey);
            if (evicted !== undefined) this.onEvict?.(evicted, oldestKey);
            this.map.delete(oldestKey);
        }
    }
}

export interface CachedCad {
    url: string;
    filename: string;
}

/**
 * Session-wide cache for downloaded CAD blobs, keyed by file name (so the same model shared
 * across criteria downloads once). Revokes the blob URL on every drop so blobs never leak.
 */
@Injectable({ providedIn: 'root' })
export class CadCacheService {

    private readonly cache = new LruCache<CachedCad>({
        maxEntries: 5,
        onEvict: (entry) => URL.revokeObjectURL(entry.url),
    });

    has(name: string): boolean {
        return this.cache.has(name);
    }

    get(name: string): CachedCad | undefined {
        return this.cache.get(name);
    }

    set(name: string, value: CachedCad): void {
        this.cache.set(name, value);
    }

    delete(name: string): void {
        this.cache.delete(name);
    }

    clear(): void {
        this.cache.clear();
    }
}
