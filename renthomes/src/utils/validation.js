export function validateProperty(input) {
  const errors = {}
  if (!input.title || input.title.trim().length < 3) errors.title = 'Title is required'
  if (!input.description || input.description.trim().length < 10) errors.description = 'Description is required'
  if (input.price == null || Number.isNaN(Number(input.price))) errors.price = 'Valid price is required'
  if (!input.location || input.location.trim().length < 2) errors.location = 'Location is required'
  if (input.bedrooms == null || Number.isNaN(Number(input.bedrooms))) errors.bedrooms = 'Valid bedroom count is required'
  return errors
}

export function validateAuth(input, mode) {
  const errors = {}
  if (mode === 'signup' && (!input.name || input.name.trim().length < 2)) errors.name = 'Name is required'
  if (!input.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) errors.email = 'Valid email is required'
  if (!input.password || input.password.length < 6) errors.password = 'Password must be at least 6 characters'
  return errors
}

