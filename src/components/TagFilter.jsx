import { Search, X } from 'lucide-react';

export default function TagFilter({
  tags,
  selectedTag,
  onSelectTag,
  searchQuery,
  onSearchChange,
}) {
  const handleTagClick = (tag) => {
    onSelectTag(selectedTag === tag ? null : tag);
  };

  return (
    <div className="project-filter-box">
      <div className="project-search-wrapper">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          className="project-search-input"
          placeholder="Search projects by keyword (e.g. Python, C++, React)..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search projects"
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="project-filter-tags">
        <button
          type="button"
          className={`filter-pill ${selectedTag === null ? 'active' : ''}`}
          onClick={() => onSelectTag(null)}
        >
          All
        </button>

        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`filter-pill ${selectedTag === tag ? 'active' : ''}`}
            onClick={() => handleTagClick(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}