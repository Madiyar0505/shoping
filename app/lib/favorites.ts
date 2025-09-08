interface FavoriteProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  image?: string;
  category?: string;
  rating?: number;
  reviews?: number;
}

class FavoritesManager {
  private static instance: FavoritesManager;
  private favorites: FavoriteProduct[] = [];

  private constructor() {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('favorites');
      if (stored) {
        this.favorites = JSON.parse(stored);
      }
    }
  }

  public static getInstance(): FavoritesManager {
    if (!FavoritesManager.instance) {
      FavoritesManager.instance = new FavoritesManager();
    }
    return FavoritesManager.instance;
  }

  public addToFavorites(product: FavoriteProduct): void {
    if (!this.favorites.some(fav => fav.id === product.id)) {
      this.favorites.push(product);
      this.saveFavorites();
    }
  }

  public removeFromFavorites(productId: number): void {
    this.favorites = this.favorites.filter(fav => fav.id !== productId);
    this.saveFavorites();
  }

  public getFavorites(): FavoriteProduct[] {
    return this.favorites;
  }

  public isFavorite(productId: number): boolean {
    return this.favorites.some(fav => fav.id === productId);
  }

  private saveFavorites(): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }
  }
}

export default FavoritesManager; 