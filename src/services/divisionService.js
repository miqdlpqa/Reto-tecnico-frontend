import API_BASE_URL from '../config/api';

const normalizeDivision = (division) => {
  const { children, ...rest } = division;

  return {
    ...rest,
    id: division.id,
    name: division.name,
    parent_id: division.parent_id,
    level: division.level,
    collaborators: division.collaborators,
    ambassador: division.ambassador ?? division.ambassadors ?? '-',
    ambassadors: division.ambassador ?? division.ambassadors ?? '-',
    created_at: division.created_at,
    updated_at: division.updated_at,
  };
};

export const getAllDivisions = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/divisions`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log('Respuesta del backend - getAllDivisions:', data);

    let divisionsArray = [];
    if (Array.isArray(data)) {
      divisionsArray = data.map(normalizeDivision);
    } else if (data && typeof data === 'object') {
      if (Array.isArray(data.data)) {
        divisionsArray = data.data.map(normalizeDivision);
      } else if (Array.isArray(data.divisions)) {
        divisionsArray = data.divisions.map(normalizeDivision);
      } else if (Array.isArray(data.items)) {
        divisionsArray = data.items.map(normalizeDivision);
      }
    }

    return divisionsArray;
  } catch (error) {
    console.error('Error en getAllDivisions:', error);
    throw error;
  }
};

export const getDivisionById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/divisions/${id}`);
    if (!response.ok) throw new Error('Error fetching division');
    const data = await response.json();
    return normalizeDivision(data);
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

export const createDivision = async (divisionData) => {
  try {
    const payload = {
      name: divisionData.name,
      parent_id: divisionData.parent_id ?? null,
      level: divisionData.level ?? 1,
      collaborators: divisionData.collaborators ?? 0,
      ambassador: divisionData.ambassadors ?? divisionData.ambassador ?? '-',
    };

    const response = await fetch(`${API_BASE_URL}/divisions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error('Error creating division');
    const data = await response.json();
    return normalizeDivision(data);
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

export const updateDivision = async (id, divisionData) => {
  try {
    const payload = {
      name: divisionData.name,
      parent_id: divisionData.parent_id ?? null,
      level: divisionData.level ?? 1,
      collaborators: divisionData.collaborators ?? 0,
      ambassador: divisionData.ambassadors ?? divisionData.ambassador ?? '-',
    };

    const response = await fetch(`${API_BASE_URL}/divisions/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error('Error updating division');
    const data = await response.json();
    return normalizeDivision(data);
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

export const deleteDivision = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/divisions/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error deleting division');

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    }

    return { id, message: 'Division deleted' };
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

export const getSubdivisions = async (divisionId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/divisions/${divisionId}/subdivisions`);
    if (!response.ok) throw new Error('Error fetching subdivisions');
    const data = await response.json();

    let subdivisionsArray = [];
    if (Array.isArray(data)) {
      subdivisionsArray = data.map(normalizeDivision);
    } else if (data && Array.isArray(data.data)) {
      subdivisionsArray = data.data.map(normalizeDivision);
    } else if (data && Array.isArray(data.subdivisions)) {
      subdivisionsArray = data.subdivisions.map(normalizeDivision);
    }

    return subdivisionsArray;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};