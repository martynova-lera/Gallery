export const saveImages = (images: string[]) => {
  localStorage.setItem('images', JSON.stringify(images));
};

export const loadImages = (): string[] => {
  const data = localStorage.getItem('images');
  return data ? JSON.parse(data) : [];
};

export const saveUser = (user: { name: string }) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const loadUser = () => {
  const data = localStorage.getItem('user');
  return data ? JSON.parse(data) : null;
};