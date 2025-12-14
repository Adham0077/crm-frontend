export interface IResponse<T> {
  currentPage: number;
  pageSize: number;
  statusCode: number;
  to: number;
  totalElements: number;
  totalPages: number;
  message: {
    uz: string;
    en: string;
    ru: string;
  };
  data: T[];
}

export interface TeacherList {
  createdAt: string;
  avatarUrl: string;
  groups: {
    createdAt: string;
    id: string;
    isActive: boolean;
    isDeleted: boolean;
    lessonTime: string;
    name: string;
    teacherId: string;
    updatedAt: string;
  }[];
  id: string;
  isActive: boolean;
  isDeleted: boolean;
  name: string;
  password: string;
  role: string;
  specifications: {
    category: string;
    id: string;
    name: string;
  }[];
  updatedAt: string;
  username: string;
}

export interface TeacherField {
  username: string;
  password?: string;
  specification: string[];
  name: string;
}

export interface EditProfileT {
  statusCode: number;
  message: {
    uz: string;
    en: string;
    ru: string;
  };
  data: {
    createdAt: string;
    updatedAt: string;
    deletedAt: any;
    avatarUrl: string;
    url: string;
    id: string;
    isActive: boolean;
    isDeleted: boolean;
    username: string;
    name: string;
    password: string;
    role: string;
    specifications: {
      category: string;
      id: string;
      name: string;
    }[];
  };
}

export interface TeacherDetailT {
  statusCode: number;
  message: {
    uz: string;
    en: string;
    ru: string;
  };
  data: {
    createdAt: string;
    avatarUrl: string;
    groups: {
      createdAt: string;
      id: string;
      isActive: boolean;
      isDeleted: boolean;
      lessonTime: string;
      name: string;
      teacherId: string;
      updatedAt: string;
    }[];
    id: string;
    isActive: boolean;
    isDeleted: boolean;
    name: string;
    password: string;
    role: string;
    specifications: {
      category: string;
      id: string;
      name: string;
    }[];
    updatedAt: string;
    username: string;
  };
}

export interface TeacherProfileT {
  statusCode: number;
  message: {
    uz: string;
    en: string;
    ru: string;
  };
  data: {
    createdAt: string;
    avatarUrl: string;
    url: string;
    groups: {
      id: string;
      createdAt: string;
      updatedAt: string;
      deletedAt: any;
      isActive: boolean;
      isDeleted: boolean;
      startTime: string;
      endTime: string;
      durationInMonths: number;
      name: string;
      teacherId: string;
    }[];
    id: string;
    isActive: boolean;
    isDeleted: boolean;
    name: string;
    password: string;
    role: string;
    specifications: {
      category: string;
      id: string;
      name: string;
    }[];
    updatedAt: string;
    deletedAt: any;
    username: string;
  };
}


export interface GroupDetailT {
  statusCode: number;
  message: {
    uz: string;
    en: string;
    ru: string;
  };
  data: {
    id: string;
    name: string;
    startTime: string;
    endTime: string;
    durationInMonths: number;
    students: {
      id: string;
      name: string;
      email: string;
    }[];
    teacher: {
      id: string;
      name: string;
    }
  }
}

export interface Specifications {
  data: {
    category: string;
    id: string;
    name: string;
  }[];
}

export interface StudentsResponse {
  statusCode: number;
  message: {
    uz: string;
    en: string;
    ru: string;
  };
  data: {
    id: string;
    name: string;
    email: string;
    grade:string;
    behavior: string;
    group: {
      id: string;
      name: string;
    };
  }[];
}

