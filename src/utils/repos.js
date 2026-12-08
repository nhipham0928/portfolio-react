const TTL = 10 * 60 * 1000; // 10 phút

function readCache(user) {
  try {
    const raw = localStorage.getItem('repos:' + user);
    if (!raw) return null;
    const { at, repos } = JSON.parse(raw);
    if (Date.now() - at > TTL) return null;
    return repos;
  } catch {
    return null;
  }
}

function writeCache(user, repos) {
  try {
    localStorage.setItem(
      'repos:' + user,
      JSON.stringify({ at: Date.now(), repos })
    );
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
}

export async function loadRepos(user) {
  const cached = readCache(user);
  if (cached) return cached;

  const url = `https://api.github.com/users/${user}/repos?sort=updated&per_page=6`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('GitHub trả về ' + res.status);
  }

  const data = await res.json();
  const formatted = data.map((r) => ({
    id: r.id,
    name: r.name,
    url: r.html_url,
    desc: r.description ?? 'Chưa có mô tả',
    stars: r.stargazers_count,
  }));

  writeCache(user, formatted);
  return formatted;
}